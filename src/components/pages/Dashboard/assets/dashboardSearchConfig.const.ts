import type { SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

export const dashboardSearchConfig: SearchConfig = {
  description: 'Dashboard search configuration',
  filters: {
    status: {
      type: 'single',
      label: 'Order Status',
      backendFieldName: 'OrderStatus',
      fieldLocation: 'OrderStatus',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              value: 'DRAFT',
              label: 'Draft',
              count: 10,
            },
            {
              value: 'PROCESSING',
              label: 'Processing',
              count: 10,
            },
            {
              value: 'COMPLETED',
              label: 'Completed',
              count: 10,
            },
          ],
          { keyAttributes: 'value' }
        ),
        keys: {
          value: 'value',
          label: 'label',
        },
        defaultValue: {
          value: 'DRAFT',
          item: {
            key: 'DRAFT',
            data: {
              value: 'DRAFT',
              label: 'Draft',
            },
          },
        },
      },
    },
    orderDate: {
      type: 'dateRange',
      label: 'Order Date',
      backendFieldName: 'OrderDate',
      fieldLocation: 'OrderDate',
      optionsConfig: {
        range: {
          start: '2020-01-01',
          end: '2020-07-01',
        },
      },
    },
    firstName: {
      type: 'keyword',
      label: 'First Name - Meg',
      backendFieldName: 'CustomerDetails-FirstName',
      fieldLocation: 'CustomerDetails-FirstName',
      optionsConfig: {
        text: 'Meg',
      },
    },
    amount: {
      type: 'numericRange',
      label: 'Total Amount',
      backendFieldName: 'TotalAmount',
      fieldLocation: 'TotalAmount',
      optionsConfig: {
        range: {
          start: 0,
          end: 9999,
        },
      },
    },
    keyword: {
      type: 'keyword',
      label: 'Keyword - Golz',
      backendFieldName: 'keyword',
      fieldLocation: 'keyword',
      optionsConfig: {
        text: 'Golz',
      },
    },
  },
};
