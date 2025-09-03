import { memo } from 'preact/compat';
import type { FunctionalComponent } from 'preact';

/**
 * Summary type def
 */
type Summary = { label: string; value: string };
/**
 * Summary component
 *
 * @param props component properties
 * @param props.label label
 * @param props.value value
 * @returns VNode
 */
export const Summary: FunctionalComponent<Summary> = memo((props: Summary) => {
  return (
    <div class="oj-flex-bar">
      <div class="oj-sm-margin-10x-end">
        <div class="oj-typography-body-md oj-typography-semi-bold oj-text-color-secondary">{props.label}</div>
        <div class="oj-typography-subheading-md oj-text-color-primary">{props.value}</div>
      </div>
    </div>
  );
});
