import type { FunctionalComponent, VNode } from 'preact';
import { useContext, useEffect, useState, useMemo } from 'preact/hooks';
import { type DataGridColumn, DataGridDataProvider, useConfiguration, useGbuMetadataService } from '@gbu/rapid-providers';
import { defaultOptions } from '@gbu/rapid-providers';
import type { DataGridCellContext } from '@gbu/rapid-pages';
import { bottomDrawerDataGridColumns } from './bottomDrawerDataGridColumns';
import { GbuDataGrid, GbuSuspenseFallback } from '@gbu/rapid-components';
import { RowSelectionContext } from '../providers/RowSelectionProvider';
import './bottomDrawerDataGrid.css';
import { CellRenderer } from '../renderers/CellRenderer/CellRenderer';
import type { DataGridData } from '../dataGridDataModel';
import type { DataMgmtResponseData } from '../assets/sampleChildrenFunction';
import { configurationDefaults } from '../../../../constants/configuration';

/**
 * Grid for the bottom drawer.
 *
 * @returns VNode
 */
export const BottomDrawerDataGrid: FunctionalComponent = (): VNode => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [loading, setLoading] = useState(true);
  const dataProvider = useMemo(() => {
    return new DataGridDataProvider<DataGridData>({
      ...defaultOptions,
      keyAttributes: ['id'],
      columns: bottomDrawerDataGridColumns as DataGridColumn<{ id: string }>[],
    });
  }, []);

  const [primaryGridSelectedRows] = useContext(RowSelectionContext);
  useEffect(() => {
    /**
     * Fetch delegate stub - fixme
     *
     * @param offset - The offset to retrieve data from.
     */
    dataProvider.fetchDelegate = async (offset: number): Promise<DataGridData[] | null> => {
      if (offset !== 0) {
        return null;
      }

      try {
        const response = await getMetadata<DataMgmtResponseData<DataGridData>>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.DATA_MGMT_CONTROL_ELEMENTS_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });

        return response.data;
      } catch {
        return null;
      }
    };
    dataProvider.length = 0;
    setLoading(false);
  }, [primaryGridSelectedRows, dataProvider, getMetadata, configuration]);

  return loading ? (
    <GbuSuspenseFallback />
  ) : (
    <GbuDataGrid
      data={dataProvider}
      class={'bottom-drawer-data-grid'}
      header={{
        column: {
          /**
           * Header width function.
           *
           * @param context The context
           * @param context.index The column index
           * @returns ValidWidthFormats
           */
          style: (context: { index: number }) => bottomDrawerDataGridColumns[context.index].width as string,
          freezable: 'disable',
          hidable: 'disable',
        },
      }}
      cell={{ alignment: { horizontal: 'start', vertical: 'center' } }}
    >
      <template
        slot="cellTemplate"
        render={(context: DataGridCellContext<DataGridData>): VNode => (
          <CellRenderer
            dataProvider={context.datasource as DataGridDataProvider<DataGridData>}
            data={context.item.data}
            column={context.item.metadata.gridHeaderItem.metadata.column}
            columnIndex={context.item.metadata.gridHeaderItem.metadata.effectiveIndex}
          />
        )}
      />
    </GbuDataGrid>
  );
};
