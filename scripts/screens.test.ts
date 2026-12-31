import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import * as grammar from '../src/screens/grammar.ts';
import { buildScreens, skeletonCode } from './screens.ts';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('SCREENS.md is what the grammar says now', () => {
  const skeletons = Object.fromEntries(
    readdirSync(new URL('../src/screens/skeletons/', import.meta.url))
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => [file, read(`src/screens/skeletons/${file}`)]),
  );
  const built = buildScreens({ grammar, skeletons, css: read('src/screens/layout.css') });
  expect(
    built === read('SCREENS.md'),
    'SCREENS.md does not match src/screens/grammar.ts, the skeletons or layout.css. Run `pnpm generate` and commit the file; never edit it by hand.',
  ).toBe(true);
});

test('a skeleton is written with the paths of the package, and an unknown import fails', () => {
  const source = [
    "import { useState } from 'react';",
    "import { Button } from '../../components/button';",
    "import { CheckIcon } from '../../icons';",
    "import '../layout.css';",
    '',
    'export const a = 1;',
  ].join('\n');
  expect(skeletonCode('a.tsx', source)).toBe(
    [
      "import { useState } from 'react';",
      "import { Button } from '@es-kimo/design-system';",
      "import { CheckIcon } from '@es-kimo/design-system/icons';",
      "import './screens.css';",
      '',
      'export const a = 1;',
    ].join('\n'),
  );
  expect(() => skeletonCode('a.tsx', "import { photo } from '../parts';\n")).toThrow('../parts');
});
