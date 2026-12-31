import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { styled } from '../../utils/styled';
import './sheet.css';

/**
 * `swipeDirection` on the root is the one place that says which edge the sheet belongs to:
 * `down` (the default) comes up from the bottom, `right` and `left` slide in from the side at
 * full height, `up` comes down from the top. The popup's `data-swipe-direction` styles the rest.
 */
export const {
  Root,
  Trigger,
  Portal,
  Close,
  Provider,
  SwipeArea,
  Indent,
  IndentBackground,
  VirtualKeyboardProvider,
  createHandle,
  Handle,
} = BaseDrawer;

export const Backdrop = styled(BaseDrawer.Backdrop, 'ds-sheet-backdrop');
export const Viewport = styled(BaseDrawer.Viewport, 'ds-sheet-viewport');
export const Popup = styled(BaseDrawer.Popup, 'ds-sheet-popup');
export const Content = styled(BaseDrawer.Content, 'ds-sheet-content');
export const Title = styled(BaseDrawer.Title, 'ds-sheet-title');
export const Description = styled(BaseDrawer.Description, 'ds-sheet-description');

export type HeaderProps = useRender.ComponentProps<'div'>;

/**
 * Head of a sheet that is split into head, body and foot: the title, then the close button as its
 * last child. Once a sheet has a `Body`, only the body scrolls.
 */
export function Header({ render, ref, ...props }: HeaderProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-sheet-header' }, props),
  });
}

export type BodyProps = useRender.ComponentProps<'div'>;

/** The part that scrolls. Its presence is what turns the popup into head, body and foot. */
export function Body({ render, ref, ...props }: BodyProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-sheet-body' }, props),
  });
}

export type FooterProps = useRender.ComponentProps<'div'>;

/** Always in view under the body. Two buttons split 1:2, and the filled one takes the wide side. */
export function Footer({ render, ref, ...props }: FooterProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-sheet-footer' }, props),
  });
}
