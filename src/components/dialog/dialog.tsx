import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { styled } from '../../utils/styled';
import '../../styles/surface.css';
import './dialog.css';

export const { Root, Trigger, Portal, Viewport, Close, createHandle } = BaseDialog;

export const Backdrop = styled(BaseDialog.Backdrop, 'ds-dialog-backdrop');
export const Popup = styled(BaseDialog.Popup, 'ds-dialog-popup');
export const Title = styled(BaseDialog.Title, 'ds-dialog-title');
export const Description = styled(BaseDialog.Description, 'ds-dialog-description');
