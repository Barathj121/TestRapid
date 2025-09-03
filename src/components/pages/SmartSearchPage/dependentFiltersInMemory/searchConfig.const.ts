import type { SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { resultsData } from './resultsData.const';

export const exampleSearchConfig: SearchConfig = {
  description: 'Example configuration',
  options: {
    recentSearchProviderType: 'in-memory',
  },
  filters: {
    firstName: {
      type: 'text',
      label: 'First Name',
      backendFieldName: 'firstName',
      fieldLocation: 'firstName',
      optionsConfig: {
        text: '',
      },
    },
    address: {
      type: 'single',
      label: 'Address',
      backendFieldName: 'address',
      fieldLocation: 'address',
      optionsConfig: {
        data: new ArrayDataProvider(
          resultsData.items.map((item) => {
            const itemSource = item._source;
            return itemSource;
          }),
          { keyAttributes: 'address' }
        ),
        keys: {
          value: 'address',
          label: 'address',
        },
        source: {
          type: 'dependent',
          dependentFilterIds: ['firstName'],
        },
      },
    },
  },
};
