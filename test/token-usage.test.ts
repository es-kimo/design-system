import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

/** Renaming or deleting a token must fail here instead of silently rendering nothing. */
test('every --ds-* variable used in CSS is defined', () => {
  const css = globSync(['src/**/*.css', '.storybook/*.css']).map((file) =>
    readFileSync(file, 'utf8'),
  );
  const names = (pattern: RegExp) =>
    new Set(css.flatMap((text) => [...text.matchAll(pattern)].map((m) => m[1])));

  const defined = names(/(--ds-[\w-]+)\s*:/g);
  const used = names(/var\(\s*(--ds-[\w-]+)/g);

  expect([...used].filter((name) => !defined.has(name))).toEqual([]);
});
