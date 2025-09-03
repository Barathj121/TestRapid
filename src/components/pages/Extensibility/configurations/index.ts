import type { Configurations } from '@gbu/rapid-extensibility';
import { employeeColumns } from './table/employeeColumns';

export const configurations: Configurations = {
  ...employeeColumns,
};
