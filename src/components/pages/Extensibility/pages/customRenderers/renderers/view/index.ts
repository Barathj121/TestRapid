import { renderers } from '@gbu/rapid-extensibility';
import { horizontalRuleWidgetTester, textWithHeadingControlTester, verticalLayoutTester } from '../shared/rankedTesters';
import { TextWithHeadingControl } from './controls/TextWithHeadingControl/TextWithHeadingControl';
import { VerticalLayoutRenderer } from './layouts/VerticalLayout';
import { HorizontalWidgetRenderer } from './widgets/HeadingSeparatorWidget/HorizontalRuleWidget';

/**
 * The order of renderers here is important. Place your custom renderers first,
 * and if the rank and tester match, it will use the first encountered.
 */
export const customRenderers = [
  { tester: textWithHeadingControlTester, renderer: TextWithHeadingControl },
  { tester: verticalLayoutTester, renderer: VerticalLayoutRenderer },
  { tester: horizontalRuleWidgetTester, renderer: HorizontalWidgetRenderer },
  ...renderers,
];
