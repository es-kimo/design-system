import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Table } from '../components/table';
import { mapping, others, type Page, type RuleId, rule, sizes, words } from './grammar';
import './layout.css';
import './grammar.css';

/**
 * The parts of the two grammar stories. Every word they show comes from `grammar.ts`; what is
 * here is only how a promise is pointed at: a number on the example, the same number beside the
 * promise, and one state that both of them change.
 */

interface Pointing {
  page: Page;
  active: RuleId;
  point(id: RuleId): void;
  /** The number of a promise on this page, counted through its spreads from 1. */
  number(id: RuleId): number;
}

const PointingContext = createContext<Pointing | null>(null);

export function usePointing() {
  const pointing = use(PointingContext);
  if (!pointing) throw new Error('Grammar parts must be inside <GrammarPage>.');
  return pointing;
}

/** Where a sheet or a toast of an example is drawn, so that it stays inside the example. */
const StageContext = createContext<HTMLElement | null>(null);
export const useStage = () => use(StageContext);

/** Marks an element of an example as the place a promise is about. Several elements may share one. */
export function zone(id: RuleId) {
  return { 'data-zone': id };
}

function Code({ children }: { children: string }) {
  return <span className="grammar-code">{children}</span>;
}

export function GrammarPage({ page, children }: { page: Page; children: ReactNode }) {
  const ids = useMemo(() => page.spreads.flatMap((spread) => spread.ids), [page]);
  const [active, setActive] = useState<RuleId>(ids[0]);
  const pointing = useMemo<Pointing>(
    () => ({
      page,
      active,
      point: setActive,
      number(id) {
        const index = ids.indexOf(id);
        if (index < 0) throw new Error(`"${id}" has no number on this page.`);
        return index + 1;
      },
    }),
    [page, ids, active],
  );
  return (
    <PointingContext value={pointing}>
      <div className="grammar">
        <header className="grammar-head">
          <p className="grammar-path">{page.path.join(' / ')}</p>
          <h1>{page.title}</h1>
          <p className="grammar-intro">{page.intro}</p>
          <p className="grammar-hint">
            <span className="grammar-hint-pin" aria-hidden>
              1
            </span>
            {words.hint}
          </p>
        </header>
        {children}
      </div>
    </PointingContext>
  );
}

/** One screen and the promises drawn on it: side by side on the narrow page, stacked on the wide one. */
export function Spread({ index, children }: { index: number; children: ReactNode }) {
  const { page } = usePointing();
  const { overline, title, ids } = page.spreads[index];
  return (
    <section className="grammar-spread" data-width={page.width}>
      <div className="grammar-spread-head">
        <p className="grammar-overline">{overline}</p>
        <h2>{title}</h2>
      </div>
      {children}
      <ol className="grammar-points" data-count={ids.length}>
        {ids.map((id) => (
          <li key={id}>
            <Point id={id} />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** A promise is a button: pressing it points at its place on the example. */
function Point({ id }: { id: RuleId }) {
  const { active, point, number } = usePointing();
  const { name, rule: text, why, uses = [], className } = rule(id);
  const chips = [...(className?.split(' ').map((item) => `.${item}`) ?? []), ...uses];
  return (
    <button
      type="button"
      className="grammar-point"
      aria-pressed={active === id}
      onClick={() => point(id)}
    >
      <span className="grammar-point-number">{number(id)}</span>
      <span className="grammar-point-body">
        <span className="grammar-point-head">
          <span className="grammar-point-name">{name}</span>
          <span className="grammar-point-id">{id}</span>
        </span>
        <span className="grammar-point-rule">{text}</span>
        {why && <span className="grammar-point-why">{why}</span>}
        {chips.length > 0 && (
          <span className="grammar-chips">
            {chips.map((chip) => (
              <Code key={chip}>{chip}</Code>
            ))}
          </span>
        )}
      </span>
    </button>
  );
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const same = (a: Record<string, Box>, b: Record<string, Box>) => {
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => {
      const [one, other] = [a[key], b[key]];
      return (
        other &&
        (['left', 'top', 'right', 'bottom'] as const).every(
          (side) => Math.abs(one[side] - other[side]) < 0.5,
        )
      );
    })
  );
};

export interface FrameProps {
  /** The size the example is laid out at. */
  width: number;
  height: number;
  /** Scales the example down to the room the page has, instead of standing at its own size. */
  fit?: boolean;
  /** Where a number stands: across the right edge of the frame, or in the margin left of its place. */
  pins: 'edge' | 'margin';
  /** Whether the mark of a place is drawn over a sheet of the example or under it. */
  marks?: 'over' | 'under';
  label: string;
  children: ReactNode;
}

/**
 * An example screen with numbers on it. The screen inside is built as any screen is: its places
 * only carry `data-zone`. The frame measures them and draws the mark and the number in layers of
 * its own, so nothing is added to the screen and the frame can clip it without clipping a number.
 */
export function Frame({
  width,
  height,
  fit = false,
  pins,
  marks = 'over',
  label,
  children,
}: FrameProps) {
  const { active, point, number } = usePointing();
  const frame = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<HTMLElement | null>(null);
  const [scale, setScale] = useState(1);
  const [boxes, setBoxes] = useState<Record<string, Box>>({});

  const measure = useCallback(() => {
    const root = frame.current;
    if (!root) return;
    const base = root.getBoundingClientRect();
    setScale(Math.min(1, base.width / width));
    const next: Record<string, Box> = {};
    for (const element of root.querySelectorAll<HTMLElement>('[data-zone]')) {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const box = {
        left: Math.max(0, rect.left - base.left),
        top: Math.max(0, rect.top - base.top),
        right: Math.min(base.width, rect.right - base.left),
        bottom: Math.min(base.height, rect.bottom - base.top),
      };
      const id = element.dataset.zone as string;
      const before = next[id];
      next[id] = before
        ? {
            left: Math.min(before.left, box.left),
            top: Math.min(before.top, box.top),
            right: Math.max(before.right, box.right),
            bottom: Math.max(before.bottom, box.bottom),
          }
        : box;
    }
    setBoxes((now) => (same(now, next) ? now : next));
  }, [width]);

  // A place moves when the frame is resized, when a font arrives, and when a sheet or a toast
  // comes in. None of those is a React update of this component, so each is watched for.
  useLayoutEffect(() => {
    const root = frame.current;
    if (!root) return;
    measure();
    // Measuring moves the numbers, so it waits for the frame after the one that was observed.
    let frameId = 0;
    const later = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(measure);
    };
    const resize = new ResizeObserver(later);
    const watch = () => {
      resize.disconnect();
      resize.observe(root);
      for (const element of root.querySelectorAll('[data-zone]')) resize.observe(element);
      measure();
    };
    const mutation = new MutationObserver(watch);
    for (const target of [screen.current, stage]) {
      if (target) mutation.observe(target, { childList: true, subtree: true, attributes: true });
    }
    watch();
    root.addEventListener('transitionend', measure);
    root.addEventListener('animationend', measure);
    document.fonts.ready.then(measure);
    return () => {
      cancelAnimationFrame(frameId);
      resize.disconnect();
      mutation.disconnect();
      root.removeEventListener('transitionend', measure);
      root.removeEventListener('animationend', measure);
    };
  }, [measure, stage]);

  const zones = Object.entries(boxes) as [RuleId, Box][];
  const mark = boxes[active];
  return (
    <figure
      ref={frame}
      className="grammar-frame"
      aria-label={`${words.example}: ${label}`}
      style={fit ? { maxWidth: width, aspectRatio: `${width} / ${height}` } : { width, height }}
    >
      <div className="grammar-frame-clip">
        <div className="grammar-stage" data-marks={marks} style={{ width, height, scale }}>
          <div ref={screen} className="grammar-screen">
            <StageContext value={stage}>{children}</StageContext>
          </div>
          {mark && (
            <div
              className="grammar-mark"
              style={{
                left: mark.left / scale,
                top: mark.top / scale,
                width: (mark.right - mark.left) / scale,
                height: (mark.bottom - mark.top) / scale,
              }}
            />
          )}
          <div ref={setStage} className="grammar-layer" />
        </div>
      </div>
      {zones.map(([id, box]) => {
        const lead = pins === 'edge' ? 26 : 20;
        const top = box.top + Math.min((box.bottom - box.top) / 2, lead);
        // In the margin when there is one; a place that starts at the edge keeps its number inside.
        const left =
          pins === 'edge' ? '100%' : box.left >= 36 * scale ? box.left - 18 : box.right - 28;
        return (
          <button
            key={id}
            type="button"
            className="grammar-pin"
            aria-pressed={active === id}
            style={{ left, top }}
            onClick={() => point(id)}
          >
            <span aria-hidden>{number(id)}</span>
            <span className="screen-hidden">{words.pin(number(id))}</span>
          </button>
        );
      })}
    </figure>
  );
}

function StoryName({ children }: { children: string }) {
  return <Code>{children}</Code>;
}

/** The screens that have no number: what they promise, and the story that shows it. */
export function Others() {
  const { title, columns } = words.others;
  return (
    <section className="grammar-tables">
      <div>
        <h2 id="grammar-others">{title}</h2>
        <Table.Root aria-labelledby="grammar-others">
          <Table.Header>
            <Table.Row>
              {columns.map((column) => (
                <Table.ColumnHeader key={column}>{column}</Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {others.map(({ screen, id, story }) => (
              <Table.Row key={id}>
                <Table.RowHeader className="grammar-fit">{screen}</Table.RowHeader>
                <Table.Cell className="grammar-fill">{rule(id).rule}</Table.Cell>
                <Table.Cell className="grammar-fit">
                  <StoryName>{story}</StoryName>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>
    </section>
  );
}

/** What a narrow screen becomes on a wide one, and the sizes of the wide one. */
export function MappingAndSizes() {
  return (
    <section className="grammar-tables" data-columns="2">
      <div>
        <h2 id="grammar-mapping">{words.mapping.title}</h2>
        <Table.Root aria-labelledby="grammar-mapping">
          <Table.Header>
            <Table.Row>
              {words.mapping.columns.map((column) => (
                <Table.ColumnHeader key={column}>{column}</Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {mapping.map(({ narrow, wide }) => (
              <Table.Row key={narrow}>
                <Table.Cell className="grammar-from">{narrow}</Table.Cell>
                <Table.Cell className="grammar-to">{wide}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>
      <div>
        <h2 id="grammar-sizes">{words.sizes.title}</h2>
        <Table.Root aria-labelledby="grammar-sizes">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>{words.sizes.columns[0]}</Table.ColumnHeader>
              <Table.ColumnHeader align="end">{words.sizes.columns[1]}</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {sizes.map(({ name, value }) => (
              <Table.Row key={name}>
                <Table.RowHeader className="grammar-fit">{name}</Table.RowHeader>
                <Table.Cell className="grammar-fill" align="end">
                  {value}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>
    </section>
  );
}
