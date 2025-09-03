import { editorRenderers } from '@gbu/rapid-extensibility';
import { horizontalRuleWidgetTester, textWithHeadingControlTester, verticalLayoutTester } from '../shared/rankedTesters';
import { EditorTextWithHeadingControl } from './controls/EditorTextWithHeadingControl/EditorTextWithHeadingControl';
import { EditorVerticalLayoutRenderer } from './layouts/EditorVerticalLayout/EditorVerticalLayout';
import { EditorHorizontalRuleWidgetRenderer } from './widgets/EditorHorizontalRuleWidget/EditorHorizontalRuleWidget';

/**
 * The order of renderers here is important. Place your custom renderers first,
 * and if the rank and tester match, it will use the first encountered.
 */
export const customEditorRenderers = [
  { tester: textWithHeadingControlTester, renderer: EditorTextWithHeadingControl },
  { tester: verticalLayoutTester, renderer: EditorVerticalLayoutRenderer },
  { tester: horizontalRuleWidgetTester, renderer: EditorHorizontalRuleWidgetRenderer },
  ...editorRenderers,
];
