import type * as Grammar from '../src/screens/grammar.ts';

export interface ScreensInput {
  grammar: typeof Grammar;
  /** The source of every file under `src/screens/skeletons/`, by file name. */
  skeletons: Record<string, string>;
  /** `src/screens/layout.css`, whole. */
  css: string;
}

const pkg = '@es-kimo/design-system';
const widths = { narrow: '좁은 화면', wide: '넓은 화면' } as const;

const code = (text: string) => `\`${text}\``;
const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head: readonly string[], rows: readonly (readonly string[])[]) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`);

/**
 * A skeleton as a consumer would write it: the repository's own paths become the package's, and
 * the layout becomes the file the document tells them to save. An import this does not know is
 * an error, not a guess.
 */
export function skeletonCode(file: string, source: string): string {
  const parts: string[] = [];
  const icons: string[] = [];
  const kept: string[] = [];
  let layout = false;
  const names = (clause: string | undefined, from: string) => {
    const match = /^\{([^}]*)\}$/.exec(clause?.trim() ?? '');
    if (!match) throw new Error(`${file}: only named imports can be rewritten (${from})`);
    return match[1]
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
  };
  const body = source.replace(
    /^import\s+(?:(type\s+)?([^'"]*?)\s+from\s+)?'([^']+)';\n/gm,
    (line, type: string | undefined, clause: string | undefined, from: string) => {
      if (from.startsWith('../../components/') && !type) parts.push(...names(clause, from));
      else if (from === '../../icons' && !type) icons.push(...names(clause, from));
      else if (from === '../layout.css') layout = true;
      else if (!from.startsWith('.') || /^\.\/[\w-]+$/.test(from)) kept.push(line.trimEnd());
      else throw new Error(`${file}: do not know how to write the import of '${from}'`);
      return '';
    },
  );
  if (/^import\s/m.test(body)) throw new Error(`${file}: an import could not be read`);
  const list = (items: string[]) => [...new Set(items)].sort().join(', ');
  const imports = [
    ...kept.filter((line) => !line.includes("'./")),
    parts.length > 0 && `import { ${list(parts)} } from '${pkg}';`,
    icons.length > 0 && `import { ${list(icons)} } from '${pkg}/icons';`,
    ...kept.filter((line) => line.includes("'./")),
    layout && "import './screens.css';",
  ].filter(Boolean);
  const text = body
    .split('\n')
    .filter((line) => !line.includes('biome-ignore'))
    .join('\n')
    .trim();
  return `${imports.join('\n')}\n\n${text}`;
}

/** `SCREENS.md`: the same promises as the grammar stories, for an agent to read and apply. */
export function buildScreens({ grammar, skeletons, css }: ScreensInput): string {
  const { rules, mapping, sizes, never, words, screens } = grammar;

  const ruleRows = rules.map((rule: Grammar.Rule) => [
    code(rule.id),
    rule.width,
    rule.screens.length === screens.length ? '모두' : rule.screens.join(' · '),
    rule.level,
    rule.rule,
    rule.why ?? '',
    [...(rule.className?.split(' ').map((name) => `.${name}`) ?? []), ...(rule.uses ?? [])]
      .map(code)
      .join(' '),
  ]);

  const known = new Set(grammar.skeletons.map(({ file }) => file));
  const stray = Object.keys(skeletons).filter((file) => !known.has(file));
  if (stray.length > 0) throw new Error(`Skeletons the grammar does not list: ${stray.join(', ')}`);

  const skeletonSections = (['narrow', 'wide'] as const).flatMap((width) => [
    `### ${widths[width]} (${width})`,
    '',
    ...grammar.skeletons
      .filter((skeleton) => skeleton.width === width)
      .flatMap(({ file, screens, title, note }) => {
        const source = skeletons[file];
        if (source === undefined) throw new Error(`Missing skeleton: ${file}`);
        return [
          `#### ${screens.join(' · ')} — ${title}`,
          '',
          `${code(file)} · ${note}`,
          '',
          '```tsx',
          skeletonCode(file, source),
          '```',
          '',
        ];
      }),
  ]);

  return `${[
    '<!-- src/screens/grammar.ts에서 만들어진 문서예요. 손으로 고치지 말고 원본을 고친 뒤 pnpm generate를 돌려요. -->',
    '',
    '# 화면의 화법',
    '',
    `${pkg}의 컴포넌트를 화면으로 짤 때 따르는 약속이에요.`,
    '컴포넌트는 부품이고, 이 문서는 부품을 놓는 자리와 순서예요.',
    '',
    '## 읽는 법',
    '',
    `1. 화면의 종류를 골라요: ${screens.map(code).join(' · ')}.`,
    `2. 폭을 골라요: ${code('narrow')} · ${code('wide')}. 경계는 제품이 정해요(기본 1024부터 wide). 컴포넌트는 폭에 따라 스스로 바뀌지 않으니 사용처가 두 배치 가운데 하나를 그려요.`,
    '3. [뼈대](#뼈대)에서 그 종류와 폭의 코드를 복사해 채워요. 레이아웃 클래스는 패키지에 들어 있지 않으니 [레이아웃 CSS](#레이아웃-css)도 함께 가져가요.',
    `4. [약속](#약속) 표에서 그 폭(${code('both')} 포함)과 종류의 ${code('must')}를 모두 지켰는지 확인해요. ${code('should')}는 다른 이유가 없으면 따라요.`,
    '5. [하지 않는 것](#하지-않는-것)을 한 번 더 봐요.',
    '',
    '## 약속',
    '',
    `${code('id')}는 고정 이름이에요. Storybook의 화법 스토리(Grammar)에서 번호 옆에 보이는 이름과 같아요. "쓰는 것"에서 ${code('.screen-*')}와 ${code('.pc-*')}는 레이아웃 클래스, ${code('Name.Part')}는 컴포넌트, ${code('--ds-*')}는 변수, ${code('border.subtle')} 같은 이름은 토큰(${code('--ds-color-border-subtle')})이에요. 치수는 px예요.`,
    '',
    ...table(['id', '폭', '화면', '수준', '약속', '이유', '쓰는 것'], ruleRows),
    '',
    `## ${words.mapping.title}`,
    '',
    ...table(
      words.mapping.columns,
      mapping.map(({ narrow, wide }) => [narrow, wide]),
    ),
    '',
    `## ${words.sizes.title}`,
    '',
    '넓은 화면의 치수예요(px).',
    '',
    ...table(
      words.sizes.columns,
      sizes.map(({ name, value }) => [name, value]),
    ),
    '',
    '## 뼈대',
    '',
    '컴포넌트와 토큰은 패키지에서, 레이아웃은 아래 CSS에서 와요. 스타일은 앱에서 한 번만 불러와요.',
    '',
    '```tsx',
    `import '${pkg}/styles.css';`,
    `import { Button } from '${pkg}';`,
    `import { CheckIcon } from '${pkg}/icons';`,
    "import './screens.css'; // 아래 '레이아웃 CSS'를 저장한 파일",
    '```',
    '',
    ...skeletonSections,
    '### 레이아웃 CSS',
    '',
    `${code('screens.css')}로 저장해요. 사용처의 CSS라서 ${code('@layer')} 밖에 두고(그래야 컴포넌트의 스타일을 이겨요), 값은 토큰만 써요. 쓰지 않는 규칙은 지워도 돼요.`,
    '',
    '```css',
    css.trim(),
    '```',
    '',
    '## 하지 않는 것',
    '',
    ...never.map((line) => `- ${line}`),
  ].join('\n')}\n`;
}
