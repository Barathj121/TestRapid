import type { LayoutProps } from '@jsonforms/core';
import { JsonFormsDispatch, withJsonFormsLayoutProps } from '@jsonforms/react';
import { DropTarget, type EditorUiSchema } from '@gbu/rapid-extensibility';
import './EditorVerticalLayout.css';

/**
 * Editorial version of the generic vertical layout.
 */
export const EditorVerticalLayoutRenderer = withJsonFormsLayoutProps(
  ({ uischema, schema, path, enabled, renderers, cells, visible }: LayoutProps) => {
    const verticalLayout = uischema as EditorUiSchema;

    return (
      <>
        {visible && (
          <div class="gbu-editor-block">
            <h4>Custom Vertical Layout</h4>
            {verticalLayout.elements?.length === 0 && (
              <DropTarget editorUiSchemaUuid={verticalLayout.uuid} index={0} uiSchemaType="layout">
                <span class="gbu-extensibility__editor__vertical-layout__item__padding">&nbsp;</span>
              </DropTarget>
            )}
            {verticalLayout.elements?.map((child, index) => {
              return (
                <section class="gbu-extensibility__editor__vertical-layout__item" key={child.uuid}>
                  <DropTarget editorUiSchemaUuid={verticalLayout.uuid} index={index} uiSchemaType="layout">
                    <span class="gbu-extensibility__editor__vertical-layout__item__padding">&nbsp;</span>
                  </DropTarget>
                  <section class="gbu-extensibility__editor__vertical-layout__item__display">
                    <JsonFormsDispatch
                      key={`${path}-${index}`}
                      uischema={child}
                      schema={schema}
                      path={path}
                      enabled={enabled}
                      renderers={renderers}
                      cells={cells}
                    />
                  </section>
                </section>
              );
            })}
            {verticalLayout.elements && verticalLayout.elements.length > 0 && (
              <>
                <DropTarget editorUiSchemaUuid={verticalLayout.uuid} index={verticalLayout.elements.length} uiSchemaType="layout">
                  <span class="gbu-extensibility__editor__vertical-layout__item__padding">&nbsp;</span>
                </DropTarget>
              </>
            )}
          </div>
        )}
      </>
    );
  }
);
