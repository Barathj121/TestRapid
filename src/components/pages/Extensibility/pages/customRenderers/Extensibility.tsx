import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader } from '@gbu/rapid-providers';
import { dragConfigurationDefault, Form, Palette, PaletteItem, useExtensibility } from '@gbu/rapid-extensibility';
import { templates } from '../../templates';
import { sources } from '../../sources';
import { configurations } from '../../configurations';
import { uiSchema } from '../../schema/uiSchema';
import { customRenderers } from './renderers/view';
import { customEditorRenderers } from './renderers/editor';
import { customFieldSchema } from './schema/fieldSchema';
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
    pageSubtitle: 'Custom renderers demo',
  });

  usePage({
    id: 'extensibility',
    layout: 'fixedWidth',
    extensible: true,
  });

  useExtensibility({
    /**
     * Configures what controls/widgets/layouts are allowed to be dropped onto other controls/widgets/layouts.
     *
     * Example ->
     * ```
     * {
     *   items: {   // Controls the specific items that can be dragged/dropped
     *     VerticalLayout: {
     *       allowedTargets: ['empty', 'HorizontalLayout'],  // empty defines that the target has no layout currently and is empty.
     *     },
     *     GridLayout: {
     *       allowedTargets: ['empty'],
     *     },
     *     RedwoodLayout: {
     *       allowedTargets: ['empty', 'SectionLayout'],
     *     },
     *     SectionLayout: {
     *       allowedTargets: ['RedwoodLayout'],
     *     },
     *   },
     *   types: {  // controls what types can be dragged/dropped. the "items" configuration above takes precedence.
     *     control: {
     *       allowedTypes: ['layout'],
     *     },
     *     layout: {
     *       allowedTypes: ['pattern'],
     *     },
     *     widget: {
     *       allowedTypes: ['layout'],
     *     },
     *     pattern: {
     *       allowedTypes: ['empty'],
     *     },
     *   },
     * }
     * ```
     */
    dragConfiguration: {
      ...dragConfigurationDefault,
      items: {
        ...dragConfigurationDefault.items,
        VerticalLayout: {
          allowedTargets: ['empty', 'HorizontalLayout', 'RedwoodLayout'], // allow VerticalLayout to be dropped onto RedwoodLayout
        },
      },
    },
  });

  return (
    <Form
      fieldSchema={customFieldSchema} // the list of available fields/controls that can be rendered inside the form. More info -> https://jsonforms.io/docs/integrations/react/#schema
      // Add custom palette with desired layouts/widgets (or any other category of item).
      // No need to add controls/form fields as this is calculated from the fieldSchema.
      palette={
        <Palette>
          <PaletteItem name={'RedwoodLayout'} field={'redwoodLayout'} category={'Layouts'} />
          <PaletteItem name={'SectionLayout'} field={'sectionLayout'} category={'Layouts'} />
          <PaletteItem name={'VerticalLayout'} field={'verticalLayout'} category={'Layouts'} />
          <PaletteItem name={'HeadingSeparatorWidget'} field={'headingSeparatorWidget'} category={'Widget'} />
          <PaletteItem name={'ListViewWidget'} field={'listViewWidget'} category={'Widget'} />
          <PaletteItem name={'TableWidget'} field={'tabWidget'} category={'Widget'} />
          <PaletteItem name={'HorizontalRuleWidget'} field={'horizontalRuleWidget'} category={'Widget'} />
        </Palette>
      }
      uiSchema={uiSchema} // the layout of the fields/controls to use for the form. More info -> https://jsonforms.io/docs/uischema/
      uuid={'giu-extensibility-custom-renderers-demo'} // must be universally unique to the currently rendered form
      renderers={customRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      editorRenderers={customEditorRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      sources={sources} // an object containing all sources of data that are available. is accessible to all renderers through the useExtensibility hook.
      configurations={configurations} // an object containing all configurations that are available. is accessible to all renderers through the useExtensibility hook.
      templates={templates} // an object containing all renderable templates that are available. is accessible to all renderers through the useExtensibility hook.
      events={events} // an object containing all events that are assignable to a renderer. is accessible to all renderers.
      validationMode={'ValidateAndShow'} // https://jsonforms.io/docs/validation/#validationmode
      // https://jsonforms.io/docs/integrations/react/
      onDataChange={({ data, errors }) => {
        console.info('data: ', data);
        console.info('errors: ', errors);
      }}
    />
  );
};

export default Extensibility;
