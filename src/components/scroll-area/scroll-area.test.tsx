import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { ScrollArea } from '.';

test('a named viewport is a group that the keyboard can reach', async () => {
  await render(
    <ScrollArea.Root style={{ height: 40 }}>
      <ScrollArea.Viewport aria-label="Banks">
        <div style={{ height: 200 }}>content</div>
      </ScrollArea.Viewport>
    </ScrollArea.Root>,
  );
  const viewport = page.getByRole('group', { name: 'Banks' });
  await expect.element(viewport).toHaveAttribute('tabindex', '0');
});
