import { Popover as BasePopover } from '@base-ui/react/popover';
import { styled } from '../../utils/styled';
import '../../styles/inset-button.css';
import '../../styles/surface.css';
import './popover.css';

export const { Root, Trigger, Portal, Handle, createHandle } = BasePopover;

export const Backdrop = styled(BasePopover.Backdrop, 'ds-popover-backdrop');
export const Positioner = styled(BasePopover.Positioner, 'ds-popover-positioner');
export const Popup = styled(BasePopover.Popup, 'ds-popover-popup');
export const Viewport = styled(BasePopover.Viewport, 'ds-popover-viewport');
export const Arrow = styled(BasePopover.Arrow, 'ds-popover-arrow');
export const Title = styled(BasePopover.Title, 'ds-popover-title');
export const Description = styled(BasePopover.Description, 'ds-popover-description');
/**
 * The X in the corner, when given an icon. Rendered as a `Button` (`render={<Button.Root />}`)
 * it stays where it is put and looks like the button.
 */
export const Close = styled(BasePopover.Close, 'ds-popover-close');
