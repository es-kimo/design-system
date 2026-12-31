import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { styled } from '../../utils/styled';
import './tooltip.css';

export const { Provider, Root, Portal, createHandle, Handle } = BaseTooltip;

export const Trigger = styled(BaseTooltip.Trigger, 'ds-tooltip-trigger');
export const Positioner = styled(BaseTooltip.Positioner, 'ds-tooltip-positioner');
export const Popup = styled(BaseTooltip.Popup, 'ds-tooltip-popup');
export const Arrow = styled(BaseTooltip.Arrow, 'ds-tooltip-arrow');
export const Viewport = styled(BaseTooltip.Viewport, 'ds-tooltip-viewport');
