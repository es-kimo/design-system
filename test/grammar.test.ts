import { existsSync, globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import * as ds from '../src/index.ts';
import { narrow, others, rules, skeletons, wide } from '../src/screens/grammar.ts';

const ids: string[] = rules.map(({ id }) => id);

test('every promise has a name of its own, and every number points at one', () => {
  expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);

  const numbered = [narrow, wide].flatMap((page) => page.spreads.flatMap((spread) => spread.ids));
  const listed: string[] = others.map(({ id }) => id);
  expect([...numbered, ...listed].filter((id) => !ids.includes(id))).toEqual([]);
  expect(numbered.filter((id, index) => numbered.indexOf(id) !== index)).toEqual([]);
});

test('what a promise says it uses exists', () => {
  const parts = ds as unknown as Record<string, Record<string, unknown> | undefined>;
  const layout = readFileSync('src/screens/layout.css', 'utf8');
  const css = globSync('src/**/*.css').map((file) => readFileSync(file, 'utf8'));
  const missing: string[] = [];
  for (const {
    id,
    uses = [],
    className = '',
  } of rules as readonly import('../src/screens/grammar.ts').Rule[]) {
    for (const use of uses) {
      // `Name.Part prop="value"`: the part has to be exported by the package.
      const part = /^([A-Z]\w*)\.(\w+)/.exec(use);
      if (part && !parts[part[1]]?.[part[2]]) missing.push(`${id}: ${use}`);
      // `--ds-*`: a component has to declare the variable.
      const variable = /^--ds-[\w-]+$/.exec(use);
      if (variable && !css.some((text) => text.includes(`${use}:`))) missing.push(`${id}: ${use}`);
    }
    // A layout class has to be in the CSS the document hands over.
    for (const name of className.split(' ').filter(Boolean)) {
      if (!new RegExp(`\\.${name}(?![\\w-])`).test(layout)) missing.push(`${id}: .${name}`);
    }
  }
  expect(missing).toEqual([]);
});

test('the stories and skeletons the grammar points at are there', () => {
  const stories = globSync('src/screens/*.stories.tsx').map((file) => readFileSync(file, 'utf8'));
  const lost = others
    .map(({ story }) => story)
    .filter((story) => {
      const [title, name] = story.split('/');
      return !stories.some(
        (text) => text.includes(`title: '${title}'`) && text.includes(`export const ${name}:`),
      );
    });
  expect(lost).toEqual([]);
  expect(
    skeletons
      .map(({ file }) => file)
      .filter((file) => !existsSync(`src/screens/skeletons/${file}`)),
  ).toEqual([]);
});
