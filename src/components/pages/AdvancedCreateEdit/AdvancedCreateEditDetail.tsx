import { GbuSection, GbuTable, GbuButton } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { TABLE_COLUMNS } from './assets/AdvancedCreateEdit.const';
import type { FunctionalComponent } from 'preact';
import { useEffect } from 'preact/hooks';

/**
 * Table properties
 */
type Props = {
  tableData: [];
};

/**
 *  Demo detail component for the advanced create edit component
 *
 * @param root0 -
 * @param root0.tableData - data to load into the table
 * @returns Component
 */
export const AdvancedCreateEditDetail: FunctionalComponent<Props> = ({ tableData }) => {
  const dataProvider = useMutableArrayDataProvider<[]>(tableData);

  useEffect(() => {
    dataProvider.data = [...tableData];
  }, [dataProvider, tableData]);

  return (
    <GbuSection sectionTitle="Order Lines">
      <GbuTable class="gbu-ace-demo-table" data={dataProvider} columns={TABLE_COLUMNS} aria-label="Lines Table">
        <template
          slot="actionTemplate"
          render={(item) => (
            <GbuButton chroming="borderless" aria-label={`Edit ${item.row.RequisitionLineId}`}>
              <span slot="startIcon" class="oj-ux-ico-edit" />
            </GbuButton>
          )}
        />
      </GbuTable>
    </GbuSection>
  );
};
