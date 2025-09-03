import type { ojDataGrid } from 'ojs/ojdatagrid';
import { IntlDateTimeConverter } from 'ojs/ojconverter-datetime';

/**
 * GridData item type
 */
export type gridDataType = {
  index?: number;
  firstName?: string;
  lastName?: string;
  balance?: number;
  registered?: string;
  totalAmountOrdered?: number;
  lastOrder?: string;
  company?: string;
  shortName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: number;
  countryOrigin?: string;
  gender?: string;
  age?: number;
  birthdate?: string;
  isActive?: boolean;
  height?: number;
  weight?: number;
  eyeColor?: string;
  hairColor?: string;
  latitude?: number;
  longitude?: number;
};

export const Column_Headers = [
  [
    'First Name',
    'Last Name',
    'Balance',
    'Registered',
    'Total Amount Ordered',
    'Last Order',
    'Company',
    'Short Name',
    'Phone',
    'Address',
    'City',
    'State',
    'Zip',
    'Counytry Code',
    'Gender',
    'Age',
    'Birthdate',
    'isActive',
    'Height',
    'Weight',
    'Eye Color',
    'Hair Color',
    'Latitude',
    'Longitude',
  ],
];

/**
 * ArrayDataProvider type for DataGrid
 */
export interface DataDetails {
  [propName: string]: number | string;
}
/**
 * DataGrid Column HeaderItem
 */
export interface HeaderItem {
  data: {
    data: string;
    replace: (searchValue: string | RegExp, replaceValue: string) => string;
  };
}

/**
 * Types for GridData Mock Service
 */
export interface GridDataMockService<T> {
  items: T[];
}

/**
 * Formatting Column Headers
 *
 * @param headerContext DataGrid HeaderContext
 * @returns updated Column Headers
 */
export const formatColumnHeader = (headerContext: ojDataGrid.HeaderTemplateContext<HeaderItem>): string => {
  const data = headerContext.item.data.data;
  return data.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => {
    return str.toUpperCase();
  });
};

/**
 * Updating width of column headers
 *
 * @param headerContext DataGrid.HeaderContext
 * @returns column width
 */
export const getColumnHeaderStyle = (headerContext: ojDataGrid.HeaderContext<number, string | number>): string => {
  const columnIndex = headerContext.index;
  if (columnIndex === 8) {
    return 'width:175px';
  } else if (columnIndex === 3 || columnIndex === 5 || columnIndex === 16) {
    return 'width:150px';
  } else if (columnIndex === 4) {
    return 'width:185px;';
  } else if (columnIndex === 9 || columnIndex === 11 || columnIndex === 13) {
    return 'width:250px;';
  }
  return 'width:125px;';
};

/**
 * Date Converter
 */
export const dateConverter = new IntlDateTimeConverter({
  formatType: 'date',
  dateFormat: 'medium',
});
