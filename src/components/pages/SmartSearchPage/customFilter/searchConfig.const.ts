import type { FilterConfigBase, SearchConfig } from '@gbu/rapid-providers';
import { exampleSearchConfig } from '../searchConfig.const';

/**
 * Search config with custom filter types.
 */
export type CustomSearchConfig = SearchConfig<FilterConfigBase & { type: 'custom' }>;

export const customFilterSearchConfig: CustomSearchConfig = Object.assign({}, exampleSearchConfig, {
  filters: {
    ...exampleSearchConfig.filters,
    custom: {
      type: 'custom',
      label: 'Name',
      backendFieldName: 'firstName',
      fieldLocation: 'firstName',
    },
  },
} as CustomSearchConfig);
