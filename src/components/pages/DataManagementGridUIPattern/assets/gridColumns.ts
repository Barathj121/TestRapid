import type { DataGridData } from '../dataGridDataModel';
import { type DataGridColumn, sortComparatorFactory } from '@gbu/rapid-providers';

/**
 * Type indicating the valid column width formats
 * for the {@link DataManagementGridColumn#width} property.
 * This is a subset of the [css width](https://developer.mozilla.org/en-US/docs/Web/CSS/width}
 * values and is used to define the width of each column
 * within a {@link @gbu/rapid-components#GbuDataGrid}
 */
export type ValidWidthFormats = `width:${number}px;` | `width:${number}rem;` | `width:${number}%;` | `width:calc(${string});`;

/**
 * Type extending the default {@link DataGridColumn} type to add additional functionality.
 */
export type DataManagementGridColumn<T extends object> = DataGridColumn<T> & {
  /**
   * The width of the column defined as a {@link ValidWidthFormats} or
   * as a function which returns a ValidWidthFormats.
   */
  width: ValidWidthFormats | ((column: DataManagementGridColumn<T>) => ValidWidthFormats);
  /**
   * The name of the field in the data which
   * is used to display the contents of the cell.
   */
  fieldName?: Extract<keyof DataGridData, string | number> | string;
  /**
   * An optional function used to provide formatting
   * for the cell. This can be used for things like
   * currency formatting, derived fields or calculated
   * values.
   *
   * @param value The value from the data[fieldName]
   * @returns string The formatted string.
   */
  formatter?: (value: string | number) => string;
};

const currencyFormatter = new Intl.NumberFormat(navigator.language, { style: 'currency', currency: 'USD' });
export const gridColumns: DataManagementGridColumn<DataGridData>[] = [
  {
    label: 'Level',
    width: `width: 120px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'level', direction: this.sortDirection });
    },
  },
  {
    label: 'Code',
    fieldName: 'code',
    width: `width: 120px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'code', direction: this.sortDirection });
    },
  },
  {
    label: 'Name',
    fieldName: 'name',
    width: `width: 200px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'name', direction: this.sortDirection });
    },
  },
  {
    label: 'Potential Budget',
    fieldName: 'potentialBudget',
    formatter: currencyFormatter.format,
    width: `width: 150px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'potentialBudget', direction: this.sortDirection });
    },
  },
  {
    label: 'Potential Budget Changes',
    fieldName: 'potentialBudgetChanges',
    formatter: currencyFormatter.format,
    width: `width: 150px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'potentialBudgetChanges', direction: this.sortDirection });
    },
  },
  {
    label: 'Baseline Budget',
    fieldName: 'baselineBudget',
    formatter: currencyFormatter.format,
    width: `width: 200px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'baselineBudget', direction: this.sortDirection });
    },
  },
  {
    label: 'Potential Budget Transfers',
    fieldName: 'potentialBudgetTransfers',
    formatter: currencyFormatter.format,
    width: `width: 150px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'potentialBudgetTransfers', direction: this.sortDirection });
    },
  },
  {
    label: 'Approved Budget',
    fieldName: 'approvedBudget',
    formatter: currencyFormatter.format,
    width: `width: 150px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'approvedBudget', direction: this.sortDirection });
    },
  },
  {
    label: 'Approved Budget Changes',
    fieldName: 'approvedBudgetChanges',
    formatter: currencyFormatter.format,
    width: `width: 200px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'approvedBudgetChanges', direction: this.sortDirection });
    },
  },
  {
    label: 'Original Contract',
    fieldName: 'originalContract',
    formatter: currencyFormatter.format,
    width: `width: 120px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'originalContract', direction: this.sortDirection });
    },
  },
  {
    label: 'Approved Contract Changes',
    fieldName: 'approvedContractChanges',
    formatter: currencyFormatter.format,
    width: `width: 120px;`,
    sortable: true,
    sortDirection: 'unsorted',
    /**
     * Getter for the sort comparator.
     *
     * @returns SortComparator
     */
    get sortComparator() {
      return sortComparatorFactory<DataGridData>({ attribute: 'approvedContractChanges', direction: this.sortDirection });
    },
  },
];
