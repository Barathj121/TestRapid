import type { FunctionalComponent } from 'preact';
import { GbuCButton, GbuTable } from '@gbu/rapid-components';
import type ListDataProviderView from 'ojs/ojlistdataproviderview';
import { useCallback, useMemo } from 'preact/hooks';
import type { Item } from 'ojs/ojdataprovider';
import type { Primitive } from '@gbu/rapid-models';
import type BufferingDataProvider from 'ojs/ojbufferingdataprovider';
import { KeySetImpl } from 'ojs/ojkeyset';
import type { ojTable } from 'ojs/ojtable';

/**
 * Company Employee type
 */
export type CompanyEmployee = {
  id: string;
  address: string;
  age: number;
  dateOfJoining: string;
  designation: string;
  email: string;
  firstName: string;
  gender: string;
  image: string;
  interests: string;
  lastName: string;
  maritalStatus: string;
  salary: string;
  status: string;
  tenant_id: string;
};

/**
 * Shared type for the search results list data provider
 */
export type SearchResultsDp = ListDataProviderView<Primitive, unknown, string, unknown>;

/**
 * Component input properties
 */
type Props = {
  resultsDataProvider: BufferingDataProvider<Primitive, unknown> | SearchResultsDp | undefined;
  onSelectedRowsChanged?: (selectedRows: RowSelection) => void;
};

/**
 * Type for storing keys and values of selected rows
 */
export type RowSelection = {
  values: Map<Primitive, Item<Primitive, unknown>> | undefined;
  keys: KeySetImpl<Primitive>;
};

/**
 *  Example smart search page - table view for RAPID applications.
 *
 * @param root0 smart search
 * @param root0.resultsDataProvider data provider
 * @param root0.onSelectedRowsChanged changed rows
 *  @returns JSX for the SmartSearchPage - Table page.
 */
export const SmartSearchTable: FunctionalComponent<Props> = ({ resultsDataProvider, onSelectedRowsChanged }) => {
  const selectedChanged = useCallback(
    async ({ target, detail: { value } }: CustomEvent): Promise<void> => {
      // creates array of row indexes from ranges
      const rowIndexes: number[] = value.flatMap(({ startIndex, endIndex }) =>
        startIndex?.row === undefined || endIndex?.row === undefined ? [] : [...Array(endIndex.row + 1).keys()].slice(startIndex.row)
      );

      const rowsData = rowIndexes.flatMap((item) => {
        const rowData = (target as ojTable<Primitive, unknown>).getDataForVisibleRow(item);
        if (!rowData?.key || !rowData.data) return [];
        return [{ metadata: { key: rowData.key }, data: rowData.data }];
      });
      const rowsDataMap: Map<Primitive, Item<Primitive, unknown>> | undefined = new Map(
        rowsData.map((rowData) => {
          return [rowData.metadata.key, rowData];
        })
      );

      onSelectedRowsChanged?.({
        values: rowsDataMap,
        keys: new KeySetImpl(rowsData.map((item) => item.metadata.key)),
      });
    },
    [onSelectedRowsChanged]
  );

  return useMemo(
    () => (
      <GbuTable
        class="oj-sm-margin-10x-top oj-sm-margin-3x-start"
        data={resultsDataProvider}
        selectionMode={{ row: 'multiple' }}
        onselectionChanged={selectedChanged}
        scrollPolicy="loadMoreOnScroll"
        scrollPolicyOptions={{ fetchSize: 25, scroller: 'html' }}
        columns={[
          { headerText: 'First Name', field: 'firstName', id: 'firstName', sortable: 'disabled' },
          { headerText: 'Last Name', field: 'lastName', id: 'lastName', sortable: 'disabled' },
          { headerText: 'Email', field: 'email', id: 'email', sortable: 'disabled' },
          { headerText: 'Joined', field: 'dateOfJoining', id: 'dateOfJoining', sortable: 'disabled', width: '13.5rem' },
          { headerText: 'Designation', field: 'occupation.designation', id: 'designation', sortable: 'disabled' },
          { headerText: 'Status', field: 'status', id: 'status', sortable: 'disabled' },
          { headerText: 'Age', field: 'age', id: 'age', sortable: 'disabled' },
          { headerText: 'Salary', field: 'occupation.details.salary', id: 'salary', sortable: 'disabled' },
          { headerText: 'Action', field: 'action', id: 'action', template: 'actionTemplate' },
        ]}
      >
        <template
          slot={'actionTemplate'}
          render={() => {
            return <GbuCButton label="Action" chroming={'solid'} display={'label'} />;
          }}
        />
      </GbuTable>
    ),
    [resultsDataProvider, selectedChanged]
  );
};
