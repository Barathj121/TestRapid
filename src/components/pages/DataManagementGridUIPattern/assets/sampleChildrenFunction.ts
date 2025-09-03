import type { DataGridData } from '../dataGridDataModel';
import { dataGridDataProjection } from '../dataGridDataModel';
import type { MetadataFetchCallback } from '@gbu/rapid-models';
import type { DefaultConfiguration } from '@gbu/rapid-providers';
import type { configurationDefaults } from '../../../../constants/configuration';

/**
 *  Data type from MetaDataService
 */
export type DataMgmtResponseData<T> = {
  data: T[];
};

/**
 * An example of how a children function looks
 * for use in all data providers that extend
 * AsyncHierarchicalDataProvider
 *
 * @param parent The parent item to get the children of.
 * @param parent.id The id of the parent.
 * @param getMetadata function to fetch data from metadata service
 * @param configuration configuration for setting up the data fetching request
 * @param dataMap node id to document id map
 * @returns Promise<DataGridData[]>
 */
export const SAMPLE_CHILDREN_FUNCTION = async (
  parent: {
    id: string;
  },
  getMetadata: MetadataFetchCallback,
  configuration: typeof configurationDefaults & DefaultConfiguration,
  dataMap: object
): Promise<DataGridData[]> => {
  try {
    const response = await getMetadata<DataMgmtResponseData<Record<string, unknown>>>({
      endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
      documentId: dataMap[parent.id],
      partnerId: configuration.USER_PARTNER_ID,
      userId: configuration.USER_ID,
      tenantId: configuration.USER_TENANT_ID,
      userRoles: configuration.USER_ROLES,
    });

    const datas = response.data;
    return datas.map((data) => dataGridDataProjection(data));
  } catch {
    return [];
  }
};
