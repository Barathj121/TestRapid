import type { FunctionalComponent } from 'preact';
import { getMetadata, useConfiguration, usePage, usePageHeader, createDocument, updateDocument } from '@gbu/rapid-providers';
import { Form, type UiSchema, renderers, editorRenderers, useExtensibility } from '@gbu/rapid-extensibility';
import { useEffect, useState } from 'preact/hooks';
import { configurationDefaults } from '../../../../../constants/configuration';
import { templates } from '../../templates';
import { sources } from '../../sources';
import { fieldSchema } from '../../schema/fieldSchema';
import { configurations } from '../../configurations';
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
  const configuration = useConfiguration(configurationDefaults);
  const [, setData] = useState({
    employmentType: 'contractor',
    gender: 'male',
  });
  const formUuid = 'giu-extensibility-service-integration-demo';

  usePageHeader({
    pageTitle: 'Extensibility',
    pageSubtitle: 'Service Integration demo',
  });

  usePage({
    id: 'extensibility',
    layout: 'fixedWidth',
    extensible: true,
  });

  const { setUiSchema } = useExtensibility({
    actions: {
      /**
       * Example for demo.
       *
       * @param root0 -
       * @param root0.formId The active form ID.
       * @param root0.uiSchema The layout schema for the form.
       */
      onPublish: ({ uiSchema }) => {
        updateDocument({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: 'grid',
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
          requestData: uiSchema,
        });
      },
    },
  });

  useEffect(() => {
    (async () => {
      try {
        const response = await getMetadata<UiSchema>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: 'grid',
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        setUiSchema(formUuid, response);
      } catch (e) {
        createDocument({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: 'grid',
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
          requestData: {},
        });
      }
    })();
  }, [
    formUuid,
    configuration.METADATA_ENDPOINT,
    configuration.USER_ID,
    configuration.USER_PARTNER_ID,
    configuration.USER_ROLES,
    configuration.USER_TENANT_ID,
    configuration.host,
    setUiSchema,
  ]);

  return (
    <Form
      fieldSchema={fieldSchema} // the list of available fields/controls that can be rendered inside the form. More info -> https://jsonforms.io/docs/integrations/react/#schema
      uuid={'giu-extensibility-service-integration-demo'}
      renderers={renderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      editorRenderers={editorRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      sources={sources} // an object containing all sources of data that are available. is accessible to all renderers through the useExtensibility hook.
      configurations={configurations} // an object containing all configurations that are available. is accessible to all renderers through the useExtensibility hook.
      templates={templates} // an object containing all renderable templates that are available. is accessible to all renderers through the useExtensibility hook.
      events={events} // an object containing all events that are assignable to a renderer. is accessible to all renderers.
      validationMode={'ValidateAndShow'} // https://jsonforms.io/docs/validation/#validationmode
      onDataChange={({ data }) => {
        setData(data);
      }}
    />
  );
};

export default Extensibility;
