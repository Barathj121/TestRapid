import type { ControlProps } from '@jsonforms/core';
import { withJsonFormsControlProps } from '@jsonforms/react';
import { TextWithHeadingComponent } from '../../../view/controls/TextWithHeadingControl/TextWithHeadingControl';
import { EditorInputControl } from '@gbu/rapid-extensibility';

/**
 * More info on Controls -> https://jsonforms.io/docs/uischema/controls/
 * More info on renderers -> https://jsonforms.io/docs/tutorial/custom-renderers/#1-create-a-renderer
 *
 * This component will be rendered in the edit mode of Extensibility.
 */
export const EditorTextWithHeadingControl = withJsonFormsControlProps((props: ControlProps) => {
  return (
    <>
      {/* The EditorInputControl component overlays a DropTarget component on top of the view component. */}
      {/* This allows for pulling up the properties window and dragging items on top of the component in edit mode. */}
      <EditorInputControl {...props}>
        <TextWithHeadingComponent {...props} />
      </EditorInputControl>
    </>
  );
});
