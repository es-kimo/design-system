import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import * as React from 'react';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './tooltip.css';

export const { Root, Portal, createHandle, Handle } = BaseTooltip;

/**
 * A tooltip answers a hover, so it does not make the pointer wait: just long enough that
 * sweeping across a row of buttons does not flash every one of them.
 */
const OPEN_DELAY = 100;

/** The `delay` of the nearest `Provider`. Base UI keeps its own to itself, and ours must not outrank it. */
const ProviderDelay = React.createContext<number | undefined>(undefined);

export type ProviderProps = BaseTooltip.Provider.Props;

export function Provider(props: ProviderProps) {
  return (
    <ProviderDelay value={props.delay}>
      <BaseTooltip.Provider {...props} />
    </ProviderDelay>
  );
}

export interface TriggerProps<Payload = unknown> extends BaseTooltip.Trigger.Props<Payload> {
  /**
   * How long to wait before opening the tooltip on hover, in milliseconds.
   * A `Provider` with its own `delay` takes over when this is left out.
   * @default 100
   */
  delay?: number;
}

export function Trigger<Payload>({ delay, className, ...props }: TriggerProps<Payload>) {
  const providerDelay = React.use(ProviderDelay);
  return (
    <BaseTooltip.Trigger
      delay={delay ?? (providerDelay === undefined ? OPEN_DELAY : undefined)}
      {...props}
      className={cx('ds-tooltip-trigger', className)}
    />
  );
}

export const Positioner = styled(BaseTooltip.Positioner, 'ds-tooltip-positioner');
export const Popup = styled(BaseTooltip.Popup, 'ds-tooltip-popup');
export const Arrow = styled(BaseTooltip.Arrow, 'ds-tooltip-arrow');
export const Viewport = styled(BaseTooltip.Viewport, 'ds-tooltip-viewport');
