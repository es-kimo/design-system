import { build } from 'vite';
import { expect, test } from 'vitest';

/** Consumers switch themes with `color-scheme`; that only works if light-dark() ships untranspiled. */
test('published CSS keeps light-dark() and its cascade layers', async () => {
  const output = [await build({ logLevel: 'silent', build: { write: false } })].flat();
  const css = output
    .flatMap((result) => ('output' in result ? result.output : []))
    .find((file) => file.fileName === 'styles.css');
  const source = css?.type === 'asset' ? String(css.source) : '';

  expect(source).toContain('light-dark(');
  expect(source).not.toContain('lightningcss');
  expect(source).toContain('@layer ds.tokens');
  expect(source).toContain('@layer ds.components');
});
