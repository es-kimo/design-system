/**
 * DTCG token trees -> CSS custom properties + a typed TS map.
 * Fails loudly on anything it does not understand; never guesses.
 */

type Tree = { [key: string]: unknown };

interface Token {
  path: string[];
  type: string;
  value: unknown;
  dark?: unknown;
}

const PREFIX = 'ds';
const ALIAS = /^\{([^{}]+)\}$/;
const GENERIC_FAMILIES = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'cursive']);

export const cssVar = (path: string[]) => `--${PREFIX}-${path.join('-')}`;

function isObject(value: unknown): value is Tree {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function collect(tree: Tree, type: string | undefined, path: string[], out: Token[]): Token[] {
  const groupType = typeof tree.$type === 'string' ? tree.$type : type;
  if ('$value' in tree) {
    if (!groupType) throw new Error(`Token "${path.join('.')}" has no $type`);
    const ext = tree.$extensions;
    const mode = isObject(ext) && isObject(ext.mode) ? ext.mode : {};
    const unknownModes = Object.keys(mode).filter((name) => name !== 'dark');
    if (unknownModes.length) {
      throw new Error(`Token "${path.join('.')}" has unsupported modes: ${unknownModes}`);
    }
    out.push({ path, type: groupType, value: tree.$value, dark: mode.dark });
    return out;
  }
  for (const [key, child] of Object.entries(tree)) {
    if (key.startsWith('$')) continue;
    if (!isObject(child)) throw new Error(`"${[...path, key].join('.')}" is not a token or group`);
    collect(child, groupType, [...path, key], out);
  }
  return out;
}

function unit(value: unknown, where: string): string {
  if (isObject(value) && typeof value.value === 'number' && typeof value.unit === 'string') {
    return `${value.value}${value.unit}`;
  }
  throw new Error(`${where}: expected { value, unit }, got ${JSON.stringify(value)}`);
}

function color(value: unknown, where: string): string {
  if (!isObject(value) || !Array.isArray(value.components) || value.components.length !== 3) {
    throw new Error(`${where}: invalid color ${JSON.stringify(value)}`);
  }
  const [a, b, c] = value.components as number[];
  const alpha = typeof value.alpha === 'number' && value.alpha !== 1 ? ` / ${value.alpha}` : '';
  if (value.colorSpace === 'oklch') return `oklch(${a} ${b} ${c}${alpha})`;
  if (value.colorSpace === 'srgb') return `color(srgb ${a} ${b} ${c}${alpha})`;
  throw new Error(`${where}: unsupported color space "${value.colorSpace}"`);
}

export function buildTokens(trees: Tree[]): { css: string; ts: string } {
  const tokens = trees.flatMap((tree) => collect(tree, undefined, [], []));
  const byPath = new Map<string, Token>();
  for (const token of tokens) {
    const name = cssVar(token.path);
    if ([...byPath.values()].some((other) => cssVar(other.path) === name)) {
      throw new Error(`Duplicate token "${token.path.join('.')}" (${name})`);
    }
    byPath.set(token.path.join('.'), token);
  }

  const format = (value: unknown, token: Token): string => {
    const where = token.path.join('.');
    if (value === undefined || value === null || value === '') {
      throw new Error(`${where}: empty value`);
    }
    if (typeof value === 'string' && ALIAS.test(value)) {
      const target = byPath.get(value.slice(1, -1));
      if (!target) throw new Error(`${where}: unknown reference ${value}`);
      if (target.type !== token.type) {
        throw new Error(`${where}: ${value} is a ${target.type}, expected ${token.type}`);
      }
      // Keep the reference alive so overriding a primitive cascades to everything built on it.
      return `var(${cssVar(target.path)})`;
    }
    switch (token.type) {
      case 'color':
        return color(value, where);
      case 'dimension':
      case 'duration':
        return unit(value, where);
      case 'number':
      case 'fontWeight':
        if (typeof value !== 'number') throw new Error(`${where}: expected a number`);
        return String(value);
      case 'fontFamily': {
        const families = Array.isArray(value) ? value : [value];
        return families
          .map((name) => (GENERIC_FAMILIES.has(name) || /^[\w-]+$/.test(name) ? name : `"${name}"`))
          .join(', ');
      }
      case 'cubicBezier':
        if (!Array.isArray(value) || value.length !== 4) {
          throw new Error(`${where}: expected 4 numbers`);
        }
        return `cubic-bezier(${value.join(', ')})`;
      case 'shadow': {
        const layers = Array.isArray(value) ? value : [value];
        return layers
          .map((layer) => {
            if (!isObject(layer)) throw new Error(`${where}: invalid shadow layer`);
            const lengths = [layer.offsetX, layer.offsetY, layer.blur, layer.spread];
            return `${lengths.map((length) => unit(length, where)).join(' ')} ${color(layer.color, where)}`;
          })
          .join(', ');
      }
      default:
        throw new Error(`${where}: unsupported $type "${token.type}"`);
    }
  };

  const declarations = tokens.map((token) => {
    const light = format(token.value, token);
    if (token.dark === undefined) return `    ${cssVar(token.path)}: ${light};`;
    if (token.type !== 'color') {
      throw new Error(`${token.path.join('.')}: only colors can have a dark mode`);
    }
    return `    ${cssVar(token.path)}: light-dark(${light}, ${format(token.dark, token)});`;
  });

  const css = [
    '/* Generated from tokens/*.json. Do not edit. */',
    `@layer ${PREFIX}.tokens {`,
    '  :root {',
    '    color-scheme: light dark;',
    ...declarations,
    '  }',
    '}',
    '',
  ].join('\n');

  const nested: Tree = {};
  for (const token of tokens) {
    let node = nested;
    for (const key of token.path.slice(0, -1)) {
      node[key] ??= {};
      node = node[key] as Tree;
    }
    node[token.path.at(-1) as string] = `var(${cssVar(token.path)})`;
  }
  const ts = [
    '// Generated from tokens/*.json. Do not edit.',
    `export const tokens = ${JSON.stringify(nested, null, 2)} as const;`,
    '',
  ].join('\n');

  return { css, ts };
}
