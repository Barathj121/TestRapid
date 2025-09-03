import type { LayoutProps } from '@jsonforms/core';
import { withJsonFormsLayoutProps } from '@jsonforms/react';
import './HorizontalRule.css';
import { InputLayout } from '@gbu/rapid-extensibility';

/**
 * Editorial version of the generic vertical layout.
 */
export const HorizontalWidgetRenderer = withJsonFormsLayoutProps((props: LayoutProps) => {
  const { visible } = props;

  return (
    <>
      {visible && (
        <InputLayout {...props}>
          <div class="oj-gbu-horizontal-rule">
            <hr />
          </div>
        </InputLayout>
      )}
    </>
  );
});
