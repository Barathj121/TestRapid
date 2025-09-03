import { getMetadata } from '@gbu/rapid-providers';
import { useState, useCallback } from 'preact/hooks';
import type { Dispatch, StateUpdater } from 'preact/hooks';
import type { DemoFormModel, ServerResponseData } from '../assets/AdvancedCreateEdit.const';
import { canParse } from '../utils/validate';
/**
 * UseACEFetchData
 */
type UseACEFetchData = {
  formData: DemoFormModel | null;
  setFormData: Dispatch<StateUpdater<DemoFormModel>>;
  tableData: [];
  setTableData: Dispatch<StateUpdater<[]>>;
  contextInfo: { value: string; label }[];
  setContextInfo: Dispatch<StateUpdater<{ value: string; label }[]>>;
  loadData: (documentId?: string) => Promise<void>;
  generateContextInfo: (formData: DemoFormModel | null) => { value: string; label }[];
};

/**
 * useACEFetchData
 *
 * @param configuration endpoint config
 * @returns state and state updaters
 */
export const useACEFetchData = (configuration): UseACEFetchData => {
  const [formData, setFormData] = useState<DemoFormModel | null>(null);
  const [tableData, setTableData] = useState<[]>([]);
  const [contextInfo, setContextInfo] = useState<{ value: string; label }[]>([]);

  const generateContextInfo = useCallback((data, keys = ['RequisitioningBU', 'Preparer', 'PreparerEmail', 'DocumentStatus']) => {
    return keys.map((key) => {
      return {
        value: data[key],
        label: key.replace(/([a-z])([A-Z])/g, '$1 $2'),
      };
    });
  }, []);

  /**
   * Triggered when the next button is clicked in the page header.
   * The intent of this action is to load the next set of data for editing
   */
  const loadData = useCallback(
    async (documentId: string): Promise<void> => {
      if (canParse(configuration.METADATA_ENDPOINT, configuration.host) === false) {
        return;
      }
      try {
        const endpoint = new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`);
        const data = await getMetadata<ServerResponseData>({
          endpoint,
          documentId,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });

        setContextInfo(generateContextInfo(data.formData));
        setFormData(data.formData);
        setTableData(data.detailData);
      } catch (error) {
        console.warn(error instanceof Error ? error.message : error);
        return;
      }
    },
    [
      configuration.METADATA_ENDPOINT,
      configuration.USER_ID,
      configuration.USER_PARTNER_ID,
      configuration.USER_ROLES,
      configuration.USER_TENANT_ID,
      configuration.host,
      generateContextInfo,
    ]
  );

  return {
    formData,
    tableData,
    contextInfo,
    setFormData,
    setTableData,
    setContextInfo,
    loadData,
    generateContextInfo,
  };
};
