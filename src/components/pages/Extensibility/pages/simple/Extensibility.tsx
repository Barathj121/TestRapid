import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader } from '@gbu/rapid-providers';
import { Form, renderers, editorRenderers, useExtensibility } from '@gbu/rapid-extensibility';
import { fieldSchema } from '../../schema/fieldSchema';
import { uiSchema } from '../../schema/uiSchema';
import { sources } from '../../sources';
import { configurations } from '../../configurations';
import { templates } from '../../templates';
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
    pageSubtitle: 'Simple demo',
  });

  usePage({
    id: 'extensibility',
    layout: 'fixedWidth',
    extensible: true, // set this to true to show the edit button in ask oracle.
  });

  useExtensibility({
    actions: {
      /**
       * Demo of how to hook into the action for publishing the form changes.
       *
       * @param param Results from publishing the changes made to the form.
       * @param param.formId The form ID of the form being published.
       * @param param.uiSchema The updated UI schema for the form being published.
       */
      onPublish: ({ formId, uiSchema }) => {
        console.log('form id: ', formId);
        console.log('updated form layout/schema: ', uiSchema);
      },
    },
  });

  return (
    <Form
      fieldSchema={fieldSchema} // the list of available fields/controls that can be rendered inside the form. More info -> https://ajv.js.org/guide/getting-started.html#basic-data-validation
      uiSchema={uiSchema} // the layout of the fields/controls to use for the form. More info -> https://jsonforms.io/docs/uischema/
      uuid={'giu-extensibility-simple-demo'} // must be universally unique to the currently rendered form
      renderers={renderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      editorRenderers={editorRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      validationMode={'ValidateAndShow'} // https://jsonforms.io/docs/validation/#validationmode
      sources={sources} // an object containing all sources of data that are available. is accessible to all renderers through the useExtensibility hook.
      configurations={configurations} // an object containing all configurations that are available. is accessible to all renderers through the useExtensibility hook.
      templates={templates} // an object containing all renderable templates that are available. is accessible to all renderers through the useExtensibility hook.
      events={events} // an object containing all events that are assignable to a renderer. is accessible to all renderers.
      onDataChange={({ data, errors }) => {
        console.info('data: ', data);
        console.info('errors: ', errors);
      }}
    />
  );
};

export default Extensibility;
