import type { SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

export const exampleSearchConfig: SearchConfig = {
  description: 'Example configuration',
  filters: {
    name: {
      type: 'keyword',
      label: 'Name - Chris',
      backendFieldName: 'name',
      fieldLocation: 'name',
      optionsConfig: {
        text: 'Chris',
      },
    },
    orderStatus: {
      type: 'multiple',
      label: 'Order Status',
      backendFieldName: 'orderStatus',
      fieldLocation: 'orderStatus',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              value: 'success',
              label: 'Success',
            },
            {
              value: 'info',
              label: 'Info',
            },
            {
              value: 'danger',
              label: 'Danger',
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
          values: ['success'],
          items: [
            {
              key: 'success',
              data: {
                value: 'success',
                label: 'Success',
              },
            },
          ],
        },
      },
    },
    orderType: {
      type: 'multiple',
      label: 'Order Type',
      backendFieldName: 'orderType',
      fieldLocation: 'orderType',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              value: 'New',
              label: 'New',
            },
            {
              value: 'Approved',
              label: 'Approved',
            },
            {
              value: 'Pending',
              label: 'Pending',
            },
          ],
          { keyAttributes: 'value' }
        ),
        keys: {
          value: 'value',
          label: 'label',
        },
        defaultValue: {
          values: ['New'],
          items: [
            {
              key: 'New',
              data: {
                value: 'New',
                label: 'New',
              },
            },
          ],
        },
      },
    },
  },
};
