import type { DataGridData } from '../dataGridDataModel';
import type { configurationDefaults } from '../../../../constants/configuration';
import type { MetadataFetchCallback } from '@gbu/rapid-models';
import type { DefaultConfiguration } from '@gbu/rapid-providers';
import type { DataMgmtResponseData } from './sampleChildrenFunction';

/**
 * An example of how a fetch delegate looks
 * for use in all data providers that extend
 * AsyncDataProvider
 *
 * @param offset The offset to begin the fetching from.
 * @param getMetadata function to fetch data from metadata service
 * @param configuration configuration for setting up the data fetching request
 * @returns Promise<DataGridData[]>
 */
export const SAMPLE_FETCH_DELEGATE = async (
  offset: number,
  getMetadata: MetadataFetchCallback,
  configuration: typeof configurationDefaults & DefaultConfiguration
): Promise<DataGridData[]> => {
  if (offset !== 0) {
    return [];
  }

  const response = await getMetadata<DataMgmtResponseData<DataGridData>>({
    endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
    documentId: configuration.DATA_MGMT_ROOT_DOCUMENT_ID,
    partnerId: configuration.USER_PARTNER_ID,
    userId: configuration.USER_ID,
    tenantId: configuration.USER_TENANT_ID,
    userRoles: configuration.USER_ROLES,
  });

  return response.data;
};
