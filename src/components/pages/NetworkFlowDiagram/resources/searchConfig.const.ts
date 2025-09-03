import type { SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

export const exampleSearchConfig: SearchConfig = {
  description: 'Example configuration',
  filters: {
    name: {
      type: 'keyword',
      label: 'Title - Canada',
      backendFieldName: 'title',
      fieldLocation: 'title',
      optionsConfig: {
        text: 'Canada',
      },
    },
    status: {
      type: 'multiple',
      label: 'Status',
      backendFieldName: 'status',
      fieldLocation: 'status',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              value: 'error',
              label: 'Error',
            },
            {
              value: 'warning',
              label: 'Warning',
            },
          ],
          { keyAttributes: 'value' }
        ),
        keys: {
          value: 'value',
          label: 'label',
        },
        defaultValue: {
          values: ['error'],
          items: [
            {
              key: 'error',
              data: {
                value: 'error',
                label: 'Error',
              },
            },
          ],
        },
      },
    },
    subtitle: {
      type: 'keyword',
      label: 'Subtitle - Bronze',
      backendFieldName: 'subtitle',
      fieldLocation: 'subtitle',
      optionsConfig: {
        text: 'Bronze',
      },
    },
  },
};
