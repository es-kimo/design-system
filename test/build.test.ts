import { readFileSync } from 'node:fs';
import { build } from 'vite';
import { expect, test } from 'vitest';

/** Consumers switch themes with `color-scheme`; that only works if light-dark() ships untranspiled. */
test('published CSS keeps light-dark() and its cascade layers, and the grammar ships with it', async () => {
  const output = [await build({ logLevel: 'silent', build: { write: false } })].flat();
  const files = output.flatMap((result) => ('output' in result ? result.output : []));
  const css = files.find((file) => file.fileName === 'styles.css');
  const source = css?.type === 'asset' ? String(css.source) : '';

  expect(source).toContain('light-dark(');
  expect(source).not.toContain('lightningcss');
  expect(source).toContain('@layer ds.tokens');
  expect(source).toContain('@layer ds.components');

  // `exports` points an agent at this file; the layout classes themselves stay out of the CSS.
  const doc = files.find((file) => file.fileName === 'SCREENS.md');
  expect(doc?.type === 'asset' ? String(doc.source) : '').toBe(readFileSync('SCREENS.md', 'utf8'));
  expect(source).not.toContain('.screen-head');
});
