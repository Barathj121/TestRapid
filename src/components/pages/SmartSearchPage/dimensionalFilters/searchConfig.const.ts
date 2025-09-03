import type { SearchConfig } from '@gbu/rapid-providers';
import { exampleSearchConfig } from '../searchConfig.const';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

export const customFilterSearchConfig: SearchConfig = Object.assign({}, exampleSearchConfig, {
  filters: {
    ...exampleSearchConfig.filters,
    age: {
      type: 'single',
      label: 'Age',
      backendFieldName: 'ageLOV',
      fieldLocation: 'age',
      scope: 'dimensionReadonly',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              label: '0 - 20',
              value: '- 20',
            },
            {
              label: '20 - 50',
              value: '20 - 50',
            },
            {
              label: '50 -',
              value: '50 -',
            },
          ],
          { keyAttributes: 'value' }
        ),
        defaultValue: {
          value: '20 - 50',
          item: {
            key: '20 - 50',
            data: {
              value: '20 - 50',
              label: '20 - 50',
            },
          },
        },
        keys: {
          value: 'value',
          label: 'label',
        },
      },
    },
    status: {
      type: 'single',
      label: 'Status',
      backendFieldName: 'statusLOV',
      fieldLocation: 'status',
      scope: 'dimension',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              value: 'active',
              label: 'Active',
            },
            {
              value: 'terminated',
              label: 'Terminated',
            },
            {
              value: 'on-leave',
              label: 'On Leave',
            },
          ],
          { keyAttributes: 'value' }
        ),
        keys: {
          value: 'value',
          label: 'label',
        },
        defaultValue: {
          value: 'active',
          item: {
            key: 'value',
            data: {
              value: 'active',
              label: 'Active',
            },
          },
        },
      },
    },
  },
} as SearchConfig);
