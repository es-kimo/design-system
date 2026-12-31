import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { styled } from '../../utils/styled';
import './accordion.css';

export const Root = styled(BaseAccordion.Root, 'ds-accordion');
export const Item = styled(BaseAccordion.Item, 'ds-accordion-item');
export const Header = styled(BaseAccordion.Header, 'ds-accordion-header');
/** Pass the chevron as the last child; it turns over while the panel is open. */
export const Trigger = styled(BaseAccordion.Trigger, 'ds-accordion-trigger');
export const Panel = styled(BaseAccordion.Panel, 'ds-accordion-panel');
