import { and, type RankedTester, rankWith, schemaTypeIs, uiTypeIs } from '@jsonforms/core';
import { schemaOptionFormatIs } from '@gbu/rapid-extensibility';

/**
 * More info on testers -> https://jsonforms.io/docs/tutorial/custom-renderers/#2-create-a-tester
 */
export const textWithHeadingControlTester: RankedTester = rankWith(
  3, // increase the rank if other renderers are matching. if two renderers match and have the same rank, the first declared with be applied.
  and(uiTypeIs('Control'), schemaTypeIs('string'), schemaOptionFormatIs('heading')) // make sure there is a field in the fieldSchema of type "string" and has 'options: { format: "heading" }' set
);

/**
 * Apply our custom VerticalLayout before the internally defined VerticalLayout already in renderers.
 */
export const verticalLayoutTester: RankedTester = rankWith(1, uiTypeIs('VerticalLayout'));

/**
 * Apply our custom HorizontalRuleWidget.
 */
export const horizontalRuleWidgetTester: RankedTester = rankWith(1, uiTypeIs('HorizontalRuleWidget'));
