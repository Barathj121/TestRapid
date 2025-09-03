import { GbuCollectionContainer } from '@gbu/rapid-components';
import type { ojTable } from 'ojs/ojtable';
import type { FunctionalComponent } from 'preact';
import type { RowSelection } from './SmartSearchFilterTable';
import { TableView } from './SmartSearchFilterTable';
import type { CompanyEmployee } from './assets/SmartSearchFilter.typeDef';
import { generateEmployee } from './assets/SmartSearchFilter.typeDef';
import type { DataProvider } from '@oracle/oraclejet/ojdataprovider';
import type { Primitive, GbuSmartFilterDataProvider } from '@gbu/rapid-models';
import type { ColumnData } from 'oj-sp/collection-container/utils/collection-container-types';
import { useState } from 'preact/hooks';
import { SmartFilterEditDataProvider, useSmartSearchContext } from '@gbu/rapid-providers';
import { useSearchParams } from 'react-router-dom';

export const SAMPLE_TABLE_COLUMNS = [
  { headerText: 'First Name', field: 'firstName', id: 'firstName', sortable: 'disabled', template: 'firstNameSlot' },
  { headerText: 'Last Name', field: 'lastName', id: 'lastName', sortable: 'disabled' },
  { headerText: 'Email', field: 'email', id: 'email', sortable: 'disabled' },
  { headerText: 'Joined', field: 'dateOfJoining', id: 'dateOfJoining', sortable: 'disabled' },
  { headerText: 'Designation', field: 'designation', id: 'designation', sortable: 'disabled' },
  { headerText: 'Status', field: 'status', id: 'status', sortable: 'disabled' },
  { headerText: 'Age', field: 'age', id: 'age', sortable: 'disabled' },
  { headerText: 'Marital Status', field: 'maritalStatus', id: 'maritalStatus', sortable: 'disabled' },
  { headerText: 'Salary', field: 'salary', id: 'salary', sortable: 'disabled' },
] as Array<ojTable.Column<CompanyEmployee['id'], CompanyEmployee>>;

/**
 * Component input properties
 */
type Props = {
  dataProvider:
    | DataProvider<Primitive, CompanyEmployee>
    | (GbuSmartFilterDataProvider<CompanyEmployee> & DataProvider<Primitive, CompanyEmployee>)
    | null;
};

/**
 * example code to render results in a table view
 *
 * @param props props passed back from GbuSmartFilter Component
 * @param props.dataProvider - Search filter result dataprovider
 * @returns Functional Component
 */
export const TableContainer: FunctionalComponent<Props> = ({ dataProvider }) => {
  const [selectedRows, setSelectedRows] = useState<RowSelection>();
  const [activeColumns, setActiveColumns] = useState<ColumnData[]>(SAMPLE_TABLE_COLUMNS as ColumnData[]);
  const [queryParams] = useSearchParams();
  const { setTotalResults, totalResults } = useSmartSearchContext({
    queryParams,
  });

  /**
   * Add a random new item to the collection
   */
  const addNewItem = async (): Promise<void> => {
    const randomEmployeeId = (Math.random() + 1).toString(36).substring(7);

    if (dataProvider instanceof SmartFilterEditDataProvider) {
      const recordPayload = {
        metadata: { key: randomEmployeeId },
        data: generateEmployee(randomEmployeeId),
      };
      dataProvider.addItem(recordPayload);
      totalResults && setTotalResults?.(totalResults + 1);
    }
  };

  /**
   * Deletes selected items
   */
  const deleteSelectedItems = (): void => {
    if (dataProvider instanceof SmartFilterEditDataProvider) {
      selectedRows?.values?.forEach((data) => dataProvider.removeItem(data));
      totalResults && setTotalResults?.(totalResults - (selectedRows?.values?.size ?? 0));
    }
  };

  /**
   * Export the selected data to a new tab
   */
  const exportSelectedRowData = async (): Promise<void> => {
    if (selectedRows?.values?.size) {
      const selectedDataItems = await dataProvider?.fetchByKeys({
        keys: selectedRows.keys.values(),
      });

      if (selectedDataItems?.results) {
        const selectedItems = Array.from(selectedDataItems.results.values());
        const serializedValue = JSON.stringify(selectedItems);
        window.open('', '_blank')?.document.write(serializedValue);
      }
    }
  };

  /**
   * Show/hide columns in collection container
   *
   * @param {ColumnData[]} detail - active columns
   */
  const activeColumnChanged = ({ detail }): void => {
    const activeColumns = detail.value as ColumnData[];
    setActiveColumns(activeColumns);
  };

  return (
    <GbuCollectionContainer
      class="gbu-table-container"
      selectedItemsCount={selectedRows?.values?.size}
      totalItemsCount={totalResults}
      activeColumns={activeColumns}
      onactiveColumnsChanged={activeColumnChanged}
      onspAdd={addNewItem}
      onspDelete={deleteSelectedItems}
      onspExport={exportSelectedRowData}
      displayOptions={{ columns: 'on', add: 'on', delete: 'on', selector: 'off', export: 'on' }}
    >
      {
        // Before the dataprovider is set it has a default value null in the context, check if it has been already initialized
        dataProvider && (
          <TableView
            columns={activeColumns}
            resultsDataProvider={dataProvider}
            onSelectedRowsChanged={(selectedRows) => setSelectedRows(selectedRows)}
          />
        )
      }
    </GbuCollectionContainer>
  );
};
