import { useRender } from '@base-ui/react/use-render';
import './breadcrumb.css';

function withClass(base: string, className: string | undefined) {
  return className ? `${base} ${className}` : base;
}

export interface RootProps extends useRender.ComponentProps<'nav'> {
  /** Names the landmark, e.g. "현재 위치": a page usually has more than one `nav`. */
  'aria-label': string;
}

export function Root({ render, className, ...props }: RootProps) {
  return useRender({
    render,
    defaultTagName: 'nav',
    props: { ...props, className: withClass('ds-breadcrumb', className) },
  });
}

export type ListProps = useRender.ComponentProps<'ol'>;

export function List({ render, className, ...props }: ListProps) {
  return useRender({
    render,
    defaultTagName: 'ol',
    props: { ...props, className: withClass('ds-breadcrumb-list', className) },
  });
}

export type ItemProps = useRender.ComponentProps<'li'>;

/**
 * One step. The arrow before it is drawn by CSS, so it is neither an element nor read aloud.
 * Steps folded away go in an item as a menu behind a plain "⋯" button.
 */
export function Item({ render, className, ...props }: ItemProps) {
  return useRender({
    render,
    defaultTagName: 'li',
    props: { ...props, className: withClass('ds-breadcrumb-item', className) },
  });
}

export type LinkProps = useRender.ComponentProps<'a'>;

/** A step above this screen. Pass a router link to `render`. */
export function Link({ render, className, ...props }: LinkProps) {
  return useRender({
    render,
    defaultTagName: 'a',
    props: { ...props, className: withClass('ds-breadcrumb-link', className) },
  });
}

export type PageProps = useRender.ComponentProps<'span'>;

/** The screen being shown: the end of the trail, and not a link. */
export function Page({ render, className, ...props }: PageProps) {
  return useRender({
    render,
    defaultTagName: 'span',
    props: {
      'aria-current': 'page' as const,
      ...props,
      className: withClass('ds-breadcrumb-page', className),
    },
  });
}
