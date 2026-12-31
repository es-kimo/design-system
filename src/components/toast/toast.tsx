import { Toast as BaseToast } from '@base-ui/react/toast';
import { styled } from '../../utils/styled';
import './toast.css';

export const { Provider, Portal, useToastManager, createToastManager } = BaseToast;

export const Viewport = styled(BaseToast.Viewport, 'ds-toast-viewport');
export const Root = styled(BaseToast.Root, 'ds-toast');
export const Content = styled(BaseToast.Content, 'ds-toast-content');
export const Title = styled(BaseToast.Title, 'ds-toast-title');
export const Description = styled(BaseToast.Description, 'ds-toast-description');
export const Action = styled(BaseToast.Action, 'ds-toast-action');
export const Close = styled(BaseToast.Close, 'ds-toast-close');
export const Positioner = styled(BaseToast.Positioner, 'ds-toast-positioner');
export const Arrow = styled(BaseToast.Arrow, 'ds-toast-arrow');
