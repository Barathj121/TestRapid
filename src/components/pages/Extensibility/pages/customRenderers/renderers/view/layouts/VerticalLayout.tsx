import type { LayoutProps, VerticalLayout } from '@jsonforms/core';
import { JsonFormsDispatch, withJsonFormsLayoutProps } from '@jsonforms/react';
import './VerticalLayout.css';

/**
 * Layout for generic vertical content.
 */
export const VerticalLayoutRenderer = withJsonFormsLayoutProps(({ uischema, schema, path, enabled, renderers, cells, visible }: LayoutProps) => {
  const verticalLayout = uischema as VerticalLayout;

  return (
    <>
      {visible && (
        <>
          <h4>Custom Vertical Layout</h4>
          {verticalLayout.elements.map((child, index) => (
            <div key={`${path}-${index}`} class="gbu-extensibility__vertical-layout__item">
              <JsonFormsDispatch uischema={child} schema={schema} path={path} enabled={enabled} renderers={renderers} cells={cells} />
            </div>
          ))}
        </>
      )}
    </>
  );
});
