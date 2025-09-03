import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader } from '@gbu/rapid-providers';
import { Form, renderers, editorRenderers, useExtensibility } from '@gbu/rapid-extensibility';
import { templates } from '../../templates';
import { sources } from '../../sources';
import { fieldSchema } from '../../schema/fieldSchema';
import { configurations } from '../../configurations';
import { uiSchema } from '../../schema/uiSchema';
import type { JsonSchema } from '@jsonforms/core';
import { events } from '../../events';

/**
 * Extensible page.
 *
 * Powered by JSON Forms -> https://jsonforms.io/
 *
 * Examples from JSON Forms -> https://jsonforms.io/examples/basic
 * GIU Documentation -> https://gbuconfluence.oraclecorp.com/display/CDSTS/RAPID+Extensibility+Pattern
 *
 * @returns VNode The jsx to render the dynamic page.
 */
export const Extensibility: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Extensibility',
    pageSubtitle: 'Custom properties demo',
  });

  usePage({
    id: 'extensibility',
    layout: 'fixedWidth',
    extensible: true, // set this to true to show the edit button in ask oracle.
  });

  useExtensibility({
    propertiesUiSchemaByField: {
      /**
       * For the first name field defined  ../../schema/fieldSchema, use the following layout for the form
       * in the properties window when the firstName field is clicked on in edit mode.
       */
      firstName: {
        // the field in ../../schema/fieldSchema
        type: 'VerticalLayout',
        elements: [
          {
            type: 'Control',
            scope: '#/properties/firstName',
          },
          {
            type: 'Control',
            scope: '#/properties/lastName',
          },
        ],
      },
    },
    /**
     * The list of available form controls/fields to use when rendering the above UI layout
     * for a field defined in ../../schema/fieldSchema
     */
    propertiesSchemaByField: {
      firstName: {
        // the field defined in ../../schema/fieldSchema
        type: 'object',
        properties: {
          firstName: {
            type: 'string',
            description: 'Demo first name',
            options: {
              private: true, // determines if the value is saved only in the UI schema, or if the value is passed along to the GIU/JET/renderer as well
            },
          },
          lastName: {
            type: 'string',
            description: 'Demo last name',
            options: {
              private: true, // determines if the value is saved only in the UI schema, or if the value is passed along to the GIU/JET/renderer as well
            },
          },
        },
      },
    } as Record<string, JsonSchema>,
  });

  return (
    <Form
      fieldSchema={fieldSchema} // the list of available fields/controls that can be rendered inside the form. More info -> https://jsonforms.io/docs/integrations/react/#schema
      uiSchema={uiSchema} // the layout of the fields/controls to use for the form. More info -> https://jsonforms.io/docs/integrations/react/#uischema
      uuid={'giu-extensibility-custom-properties-demo'} // must be universally unique to the currently rendered form
      renderers={renderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      editorRenderers={editorRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      sources={sources} // an object containing all sources of data that are available. is accessible to all renderers through the useExtensibility hook.
      configurations={configurations} // an object containing all configurations that are available. is accessible to all renderers through the useExtensibility hook.
      templates={templates} // an object containing all renderable templates that are available. is accessible to all renderers through the useExtensibility hook.
      events={events} // an object containing all events that are assignable to a renderer. is accessible to all renderers.
      validationMode={'ValidateAndShow'} // https://jsonforms.io/docs/validation/#validationmode
      onDataChange={({ data, errors }) => {
        console.info('data: ', data);
        console.info('errors: ', errors);
      }}
    />
  );
};

export default Extensibility;
