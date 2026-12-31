import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './tabs.css';

export const Root = styled(BaseTabs.Root, 'ds-tabs');
export const Tab = styled(BaseTabs.Tab, 'ds-tabs-tab');
export const Indicator = styled(BaseTabs.Indicator, 'ds-tabs-indicator');
export const Panel = styled(BaseTabs.Panel, 'ds-tabs-panel');

export interface ListProps extends BaseTabs.List.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function List({ size = 'md', className, ...props }: ListProps) {
  return <BaseTabs.List data-size={size} {...props} className={cx('ds-tabs-list', className)} />;
}
