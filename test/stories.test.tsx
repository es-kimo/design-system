/**
 * Every story is checked for accessibility violations and compared against its
 * screenshot, in both color schemes. Components never need their own visual tests:
 * adding a story is enough.
 */
import { composeStories } from '@storybook/react-vite';
import axe from 'axe-core';
import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';

type StoryModule = Parameters<typeof composeStories>[0];
type ComposedStory = {
  run: (context: { globals: { scheme: string } }) => Promise<void>;
  parameters: { screenshot?: { width: number; height: number } };
};
/** A story may ask for its own frame (`parameters.screenshot`), e.g. a whole screen at phone size. */
const frame = { width: 800, height: 480 };

/**
 * Layers fade and scale in. Measured halfway through, their text is half transparent and fails
 * the contrast check at random. Looping animations (a spinner) never finish, so only transitions.
 */
async function settled() {
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const transitions = document.getAnimations().filter((a) => a instanceof CSSTransition);
  await Promise.all(transitions.map((a) => a.finished.catch(() => undefined)));
}

const modules = import.meta.glob<StoryModule>('../src/**/*.stories.tsx', { eager: true });

for (const module of Object.values(modules)) {
  describe(module.default.title as string, () => {
    const stories = composeStories(module) as Record<string, ComposedStory>;
    for (const [name, Story] of Object.entries(stories)) {
      for (const scheme of ['light', 'dark']) {
        test(`${name} (${scheme})`, async () => {
          const { width, height } = Story.parameters.screenshot ?? frame;
          await page.viewport(width, height);
          await Story.run({ globals: { scheme } });
          await document.fonts.ready;
          await settled();

          // Base UI's focus guards are focusable and `aria-hidden` on purpose: they hand focus on
          // the moment they receive it, which axe cannot know (`aria-hidden-focus`).
          const context = { include: document.body, exclude: '[data-base-ui-focus-guard]' };
          // While the list of an input that is typed in (Combobox, Autocomplete) is open, Base UI
          // hides the rest of the page from assistive technology without trapping focus: Tab
          // leaves the input and closes the list. axe sees only focusable things that are hidden.
          const typing = document.querySelector('input[role="combobox"][aria-expanded="true"]');
          const { violations } = await axe.run(context, {
            runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            rules: { 'aria-hidden-focus': { enabled: !typing } },
          });
          expect(
            violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((n) => n.html) })),
          ).toEqual([]);

          await expect(page).toMatchScreenshot(`${module.default.title}-${name}-${scheme}`);
        });
      }
    }
  });
}
