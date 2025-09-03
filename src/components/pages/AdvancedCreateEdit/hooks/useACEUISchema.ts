import { useEffect } from 'preact/hooks';
import { type UiSchema, useExtensibility } from '@gbu/rapid-extensibility';
import { getMetadata, createDocument } from '@gbu/rapid-providers';

/**
 * UseACEUISchema
 */
type UseACEUISchema = {
  uiSchema: UiSchema | undefined;
};

/**
 * useACEUISchema
 *
 * @param configuration endpoint config
 * @returns uiSchema state
 */
export const useACEUISchema = (configuration): UseACEUISchema => {
  const { setUiSchema, forms } = useExtensibility();
  useEffect(() => {
    (async () => {
      try {
        const response = await getMetadata<UiSchema>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.ADVANCED_CREATE_EDIT_UUID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        setUiSchema(configuration.ADVANCED_CREATE_EDIT_UUID, response);
      } catch (e) {
        createDocument({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.ADVANCED_CREATE_EDIT_UUID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
          requestData: {},
        });
      }
    })();
  }, [
    configuration.METADATA_ENDPOINT,
    configuration.USER_ID,
    configuration.USER_PARTNER_ID,
    configuration.USER_ROLES,
    configuration.USER_TENANT_ID,
    configuration.ADVANCED_CREATE_EDIT_UUID,
    configuration.host,
    setUiSchema,
  ]);

  return {
    uiSchema: forms?.[configuration.ADVANCED_CREATE_EDIT_UUID]?.uiSchema,
  };
};
