import { Separator as BaseSeparator } from '@base-ui/react/separator';
import { styled } from '../../utils/styled';
import './separator.css';

export type RootProps = BaseSeparator.Props;

/**
 * A line with no margin of its own: the spacing around it belongs to whoever places it.
 * How strong it is drawn is a matter of `--ds-separator-color`.
 */
export const Root = styled(BaseSeparator, 'ds-separator');
