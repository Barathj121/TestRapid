import type { FunctionalComponent } from 'preact';
import { GbuCollectionContainer } from '@gbu/rapid-components';
import type { RowSelection } from './SmartSearchPageTable';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { SmartSearchTable } from './SmartSearchPageTable';
import { useState, useMemo } from 'preact/hooks';
import { faker } from '@faker-js/faker';
import BufferingDataProvider from 'ojs/ojbufferingdataprovider';
import type { CompanyEmployee } from './SmartSearchPageTable';
import type { Primitive } from '@gbu/rapid-models';
import type { ojTable } from 'ojs/ojtable';
import type { ColumnData } from 'oj-sp/collection-container/utils/collection-container-types';
import type { SearchResultsDp } from './SmartSearchPageTable';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import './SmartSearchPage.css';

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
 * Generates a employee with sample data
 *
 * @param {string} employeeId - predefined employee id
 * @returns generated employee
 */
export const generateEmployee = (employeeId: string): CompanyEmployee => ({
  firstName: faker.name.firstName(),
  lastName: faker.name.lastName(),
  id: employeeId || faker.datatype.uuid(),
  address: faker.address.streetAddress(),
  age: +faker.commerce.price(18, 99, 0),
  dateOfJoining: '3333-11-11',
  designation: faker.name.jobTitle(),
  email: faker.internet.email(),
  gender: 'female',
  image: '',
  interests: faker.random.words(),
  maritalStatus: 'married',
  salary: faker.commerce.price(15000, 500000, 0),
  status: 'active',
  tenant_id: 'admintenant',
});

/**
 * Component input properties
 */
type Props = {
  dataProvider: SearchResultsDp | undefined;
  onRowChanged?: (dp: ListDataProviderView<number, unknown, string, unknown>) => void;
};

/**
 *  Example smart search page - table view for RAPID applications.
 *
 * @param props props
 * @param props.dataProvider - Search filter result dataprovider
 * @param props.onRowChanged
 * @returns JSX for the SmartSearchPage - Table page.
 */
export const SmartSearchPageTableContainer: FunctionalComponent<Props> = ({ dataProvider, onRowChanged }) => {
  const [selectedRows, setSelectedRows] = useState<RowSelection>();
  const [activeColumns, setActiveColumns] = useState<ColumnData[]>(SAMPLE_TABLE_COLUMNS as ColumnData[]);
  const [bufferingDp, setBufferingDp] = useState<BufferingDataProvider<Primitive, unknown> | undefined>(undefined);

  useMemo(() => {
    if (dataProvider != undefined) {
      setBufferingDp(new BufferingDataProvider<Primitive, unknown>(dataProvider));
    }
  }, [dataProvider]);

  /**
   * Add a random new item to the collection
   */
  const addNewItem = async (): Promise<void> => {
    if (bufferingDp instanceof BufferingDataProvider) {
      const randomEmployeeId = (Math.random() + 1).toString(36).substring(7);
      const recordPayload = {
        metadata: { key: randomEmployeeId },
        data: generateEmployee(randomEmployeeId),
      };
      bufferingDp.addItem(recordPayload);
      const updatedDP = new ListDataProviderView<number, unknown, string, unknown>(bufferingDp as BufferingDataProvider<string, unknown>);
      onRowChanged?.(updatedDP);
    }
  };

  /**
   * Deletes selected items
   */
  const deleteSelectedItems = (): void => {
    if (selectedRows && bufferingDp instanceof BufferingDataProvider) {
      selectedRows.values?.forEach((data) => bufferingDp.removeItem(data));
    }
  };

  /**
   * Export the selected data to a new tab
   */
  const exportSelectedRowData = async (): Promise<void> => {
    if (selectedRows?.values?.size) {
      const serializedValue = JSON.stringify(Array.from(selectedRows.values).map((row) => row[1]));
      window.open('', '_blank')?.document.write(serializedValue);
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
    <GbuSmartSearchPage>
      <GbuCollectionContainer
        class="gbu-table-collection-container"
        selectedItemsCount={selectedRows?.values?.size}
        activeColumns={activeColumns}
        onactiveColumnsChanged={activeColumnChanged}
        onspDelete={deleteSelectedItems}
        onspAdd={addNewItem}
        onspExport={exportSelectedRowData}
        displayOptions={{ columns: 'on', add: 'on', delete: 'on', selector: 'off', export: 'on' }}
      >
        <SmartSearchTable
          resultsDataProvider={bufferingDp}
          onSelectedRowsChanged={(selectedRows) => {
            setSelectedRows(selectedRows);
          }}
        />
      </GbuCollectionContainer>
    </GbuSmartSearchPage>
  );
};
