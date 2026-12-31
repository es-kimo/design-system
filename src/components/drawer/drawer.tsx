import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { styled } from '../../utils/styled';
import './drawer.css';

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

export const Backdrop = styled(BaseDrawer.Backdrop, 'ds-drawer-backdrop');
export const Viewport = styled(BaseDrawer.Viewport, 'ds-drawer-viewport');
export const Popup = styled(BaseDrawer.Popup, 'ds-drawer-popup');
export const Content = styled(BaseDrawer.Content, 'ds-drawer-content');
export const Title = styled(BaseDrawer.Title, 'ds-drawer-title');
export const Description = styled(BaseDrawer.Description, 'ds-drawer-description');
