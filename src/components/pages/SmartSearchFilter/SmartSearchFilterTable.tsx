import { GbuTable } from '@gbu/rapid-components';
import type { Primitive, GbuSmartFilterDataProvider } from '@gbu/rapid-models';
import type { DataProvider } from 'ojs/ojdataprovider';
import type { ojTable } from 'ojs/ojtable';
import type { FunctionalComponent } from 'preact';
import { useMemo, useCallback, useState, useRef } from 'preact/hooks';
import { RESULT_FETCH_SIZE } from './assets/SmartSearchFilter.config';
import type { CompanyEmployee } from './assets/SmartSearchFilter.typeDef';
import { GbuInputText } from '@gbu/rapid-components';
import type { Item } from 'ojs/ojdataprovider';
import { AllKeySetImpl, KeySetImpl } from 'ojs/ojkeyset';
import { SmartFilterEditDataProvider, useSetProperty } from '@gbu/rapid-providers';
import type { VNode } from 'preact';

/**
 * Type for storing keys and values of selected rows
 */
export type RowSelection = {
  values: Map<Primitive, Item<Primitive, CompanyEmployee>> | undefined;
  keys: KeySetImpl<Primitive>;
};

/**
 * Component input properties
 */
type Props = {
  columns: Array<ojTable.Column<CompanyEmployee['id'], CompanyEmployee>>;
  resultsDataProvider:
    | DataProvider<Primitive, CompanyEmployee>
    | (GbuSmartFilterDataProvider<CompanyEmployee> & DataProvider<Primitive, CompanyEmployee>);
  onSelectedRowsChanged?: (selectedRows: RowSelection) => void;
};

/**
 * Props for the FirstNameCell component
 */
type FirstNameCellProps = {
  cell: ojTable.CellTemplateContext<CompanyEmployee['id'], CompanyEmployee>;
  inputValueChanged: <T>(cell: ojTable.CellTemplateContext<Primitive, T>, value: string) => void;
};

/**
 * First name editable cell template component
 *
 * @param root0 -
 * @param root0.cell - table cell context
 * @param root0.inputValueChanged - editable cell text input value changed event
 * @returns editable cell component
 */
const EditableCell = ({ cell, inputValueChanged }: FirstNameCellProps): VNode<FirstNameCellProps> => (
  <>
    {'navigation' === cell.mode && <span data-testid={cell.data}>{cell.data}</span>}
    {'edit' === cell.mode && <GbuInputText onvalueChanged={(value) => inputValueChanged<CompanyEmployee>(cell, value.detail.value)} />}
  </>
);

/**
 * example code to render results in a table view
 *
 * @param props -
 * @param props.columns - Columns for the table
 * @param props.resultsDataProvider - Table dataprovider
 * @param props.onSelectedRowsChanged - Callback when rows are selected
 * @returns Functional Component
 */
export const TableView: FunctionalComponent<Props> = ({ columns, resultsDataProvider, onSelectedRowsChanged }) => {
  const [editRowData, setEditRowData] = useState<CompanyEmployee | null>(null);
  const tableRef = useRef<ojTable<Primitive, CompanyEmployee> | null>(null);
  /**
   * Method triggered when the editing of a field starts.
   * Can be used to set the context variables / edit state.
   *
   * @param root0 - row edit event
   * @param root0.detail - detail edit event
   */
  const beforeRowEdit = ({ detail }: ojTable.ojBeforeRowEdit<CompanyEmployee['id'], CompanyEmployee>): void => {
    const rowContext = detail.rowContext;
    setEditRowData(rowContext.item.data);
    console.info('Edit start');
  };

  /**
   * Triggered right before the edit action ends.
   * This method is intended to be used for validation and next steps like saving.
   *
   * @param {ojTable.ojBeforeRowEditEnd} event - Edit row event data
   */
  const beforeRowEditEnd = (event: ojTable.ojBeforeRowEditEnd<CompanyEmployee['id'], CompanyEmployee>): void => {
    if (!event.detail.cancelEdit) {
      console.info('Edit end', editRowData);
    }
  };

  /**
   * Triggered when a row is selected with the checkbox.
   * This method also forwards the event to the collection container that wraps it.
   *
   * @param root0 -
   * @param root0.detail - selection detail event data
   */
  const selectedChanged = useCallback(
    async ({ detail }): Promise<void> => {
      const selection: KeySetImpl<Primitive> | AllKeySetImpl<Primitive> = detail.value.row;

      if (selection instanceof KeySetImpl) {
        const selectedValues = await resultsDataProvider.fetchByKeys({
          keys: selection.values(),
        });
        const results: Map<Primitive, Item<Primitive, CompanyEmployee>> | undefined = selectedValues.results;

        onSelectedRowsChanged?.({
          values: results,
          keys: selection,
        });
      } else {
        console.info('All rows selected:', detail.value);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resultsDataProvider]
  );

  /**
   * Triggered when a edit input value has changed.
   * It updates the row using the buffering data provider interface of the dataprovider
   *
   * @param {ojTable.CellTemplateContext} cell - table cell event data
   * @param value - updated input value
   */
  const inputValueChanged = async <D,>(cell: ojTable.CellTemplateContext<Primitive, D>, value: string): Promise<void> => {
    if (resultsDataProvider instanceof SmartFilterEditDataProvider) {
      const updatedRowData = {
        metadata: { key: cell.key },
        data: {
          ...cell.row,
        },
      };
      updatedRowData.data[cell.columnKey] = value;
      resultsDataProvider.updateItem(updatedRowData);

      const updatedRow = await resultsDataProvider.fetchByKeys({
        keys: new Set([cell.key]),
      });

      console.info('Value changed ', updatedRow.results.get(cell.key));
    }
  };

  /**
   * Sets the columns property directly on the table preventing a double refresh
   * one internal table refresh happens whenever columns has changed and the other would be
   * the dependency rerender of the table that triggers a refresh
   */
  useSetProperty<ojTable<Primitive, CompanyEmployee>, Array<ojTable.Column<Primitive, CompanyEmployee>>>({
    componentRef: tableRef.current,
    propertyValue: columns,
    propertyName: 'columns',
  });

  return useMemo(
    () => (
      <GbuTable
        ref={tableRef}
        aria-label={'Employees table'}
        scrollPolicy={'loadMoreOnScroll'}
        scrollToKey={'never'}
        scrollPolicyOptions={{
          scroller: 'html',
          fetchSize: RESULT_FETCH_SIZE,
        }}
        selectionMode={{ row: 'multiple' }}
        onselectedChanged={selectedChanged}
        data={resultsDataProvider}
        columns={columns}
        editMode={'rowEdit'}
        onojBeforeRowEdit={beforeRowEdit}
        onojBeforeRowEditEnd={beforeRowEditEnd}
      >
        <template
          slot="firstNameSlot"
          render={(cell: ojTable.CellTemplateContext<CompanyEmployee['id'], CompanyEmployee>) => (
            <EditableCell cell={cell} inputValueChanged={inputValueChanged} />
          )}
        />
      </GbuTable>
    ),
    /**
     * The table should only rerender when the dataprovider is set / reset.
     * Otherwise the oj-table will refetch the data on each rerender - initial fetch
     */
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resultsDataProvider]
  );
};
