import { type SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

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
    gender: {
      type: 'multiple',
      label: 'Gender',
      backendFieldName: 'gender',
      fieldLocation: 'gender',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              label: 'Male',
              value: 'Male',
            },
            {
              label: 'Female',
              value: 'Female',
            },
          ],
          { keyAttributes: 'value' }
        ),
        keys: {
          value: 'value',
          label: 'label',
        },
      },
    },
  },
};
