import type { LayoutProps } from '@jsonforms/core';
import { withJsonFormsLayoutProps } from '@jsonforms/react';
import { EditorInputLayout } from '@gbu/rapid-extensibility';
import './EditorHorizontalRuleWidget.css';

/**
 * Editorial version of the generic horizontal rule layout.
 */
export const EditorHorizontalRuleWidgetRenderer = withJsonFormsLayoutProps((props: LayoutProps) => {
  const { visible } = props;

  return (
    <>
      {visible && (
        <EditorInputLayout {...props}>
          <div class="oj-gbu-horizontal-rule">
            <hr />
          </div>
        </EditorInputLayout>
      )}
    </>
  );
});
