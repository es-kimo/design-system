import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { styled } from '../../utils/styled';
import './collapsible.css';

/** One part of the content that folds away. Several questions in a list are an `Accordion`. */
export const Root = styled(BaseCollapsible.Root, 'ds-collapsible');
/** Pass the chevron as the last child; it turns over while the panel is open. */
export const Trigger = styled(BaseCollapsible.Trigger, 'ds-collapsible-trigger');
export const Panel = styled(BaseCollapsible.Panel, 'ds-collapsible-panel');
