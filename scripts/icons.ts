/**
 * icons/*.svg -> one tree-shakable React component per icon.
 * Root presentation attributes are kept as-is, so stroked and filled icons can coexist.
 */

const ROOT_ATTRS = [
  'viewBox',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
];
const SHAPES = new Set(['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g']);

const camel = (name: string) =>
  name.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());
const pascal = (name: string) => camel(`-${name}`);

function attrs(source: string): [string, string][] {
  return [...source.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map(([, name, value]) => [name, value]);
}

export function buildIcon(file: string, svg: string): { name: string; code: string } {
  const match = svg.replace(/<!--[\s\S]*?-->/g, '').match(/<svg([^>]*)>([\s\S]*)<\/svg>/);
  if (!match) throw new Error(`${file}: not an <svg> document`);
  const [, rootSource, body] = match;

  const root = Object.fromEntries(attrs(rootSource).filter(([name]) => ROOT_ATTRS.includes(name)));
  if (!root.viewBox) throw new Error(`${file}: missing viewBox`);

  const children = body.replace(
    /<(\/?)([\w-]+)([^>]*?)(\/?)>/g,
    (_, close, tag, source, selfClose) => {
      if (!SHAPES.has(tag)) throw new Error(`${file}: unsupported element <${tag}>`);
      const props = attrs(source).map(([name, value]) => {
        if (name === 'style' || name === 'class')
          throw new Error(`${file}: "${name}" is not allowed`);
        return ` ${camel(name)}="${value}"`;
      });
      return `<${close}${tag}${props.join('')}${selfClose ? ' /' : ''}>`;
    },
  );

  const name = `${pascal(file.replace(/\.svg$/, ''))}Icon`;
  const rootProps = Object.entries(root).map(([key, value]) => `${camel(key)}="${value}"`);
  const code = [
    `export function ${name}(props: IconProps) {`,
    '  return (',
    `    <Icon ${rootProps.join(' ')} {...props}>`,
    ...children
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `      ${line}`),
    '    </Icon>',
    '  );',
    '}',
  ].join('\n');
  return { name, code };
}

export function buildIcons(files: { file: string; svg: string }[]): string {
  const icons = files.map(({ file, svg }) => buildIcon(file, svg));
  const duplicate = icons.find(
    (icon, index) => icons.findIndex((other) => other.name === icon.name) !== index,
  );
  if (duplicate) throw new Error(`Duplicate icon name ${duplicate.name}`);
  return [
    '// Generated from icons/*.svg. Do not edit.',
    "import { Icon, type IconProps } from '../icon/icon';",
    ...icons.map((icon) => `\n${icon.code}`),
    '',
  ].join('\n');
}
