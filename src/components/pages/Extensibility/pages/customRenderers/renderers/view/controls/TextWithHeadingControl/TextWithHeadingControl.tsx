import type { ControlProps } from '@jsonforms/core';
import { withJsonFormsControlProps } from '@jsonforms/react';
import { GbuInputText } from '@gbu/rapid-components';
import type { FunctionalComponent } from 'preact';
import { InputControl } from '@gbu/rapid-extensibility';

/**
 * Component for view renderer logic.
 *
 * More info on Controls -> https://jsonforms.io/docs/uischema/controls/
 * More info on renderers -> https://jsonforms.io/docs/tutorial/custom-renderers/#1-create-a-renderer
 * This component will be rendered in the view mode of Extensibility.
 *
 * @param props The control props from JSON forms.
 * @returns VNode The controlled view renderer component.
 */
export const TextWithHeadingComponent: FunctionalComponent<ControlProps> = (props) => {
  return (
    <>
      <h4>{props.label}</h4>
      {/* The InputControl takes the control properties from JSON forms and converts those props to props that are compatible to the JET/GBU component */}
      {/* Don't use the input control if you are not using a component that is API compatible to the GBU/JET component */}
      <InputControl {...props}>
        <GbuInputText />
      </InputControl>
    </>
  );
};

export const TextWithHeadingControl = withJsonFormsControlProps(TextWithHeadingComponent);
