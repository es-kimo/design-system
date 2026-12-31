import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import { styled } from '../../utils/styled';
import '../../styles/surface.css';
/* It is the dialog, asked as a question: every rule is shared with `Dialog`, variables included. */
import '../dialog/dialog.css';

export const { Root, Trigger, Portal, Viewport, Close, Handle, createHandle } = BaseAlertDialog;

export const Backdrop = styled(BaseAlertDialog.Backdrop, 'ds-alert-dialog-backdrop');
export const Popup = styled(BaseAlertDialog.Popup, 'ds-alert-dialog-popup');
export const Title = styled(BaseAlertDialog.Title, 'ds-alert-dialog-title');
export const Description = styled(BaseAlertDialog.Description, 'ds-alert-dialog-description');
