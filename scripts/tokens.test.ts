import { expect, test } from 'vitest';
import { buildTokens } from './tokens.ts';

const oklch = (l: number) => ({ colorSpace: 'oklch', components: [l, 0, 0] });

test('aliases stay references and dark values become light-dark()', () => {
  const { css, ts } = buildTokens([
    { color: { $type: 'color', white: { $value: oklch(1) }, black: { $value: oklch(0) } } },
    {
      color: {
        $type: 'color',
        bg: { $value: '{color.white}', $extensions: { mode: { dark: '{color.black}' } } },
      },
    },
  ]);

  expect(css).toContain('--ds-color-white: oklch(1 0 0);');
  expect(css).toContain('--ds-color-bg: light-dark(var(--ds-color-white), var(--ds-color-black));');
  expect(ts).toContain('"bg": "var(--ds-color-bg)"');
});

test('rejects input it cannot represent exactly', () => {
  const build = (token: object) => () => buildTokens([{ group: { token } }]);

  expect(build({ $type: 'color', $value: '{color.missing}' })).toThrow('unknown reference');
  expect(build({ $value: oklch(1) })).toThrow('no $type');
  expect(build({ $type: 'gradient', $value: [] })).toThrow('unsupported $type');
  expect(build({ $type: 'color', $value: { colorSpace: 'lab', components: [1, 0, 0] } })).toThrow(
    'unsupported color space',
  );
});
