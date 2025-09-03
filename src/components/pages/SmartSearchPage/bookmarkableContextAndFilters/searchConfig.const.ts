import type { SearchConfig } from '@gbu/rapid-providers';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

export const exampleSearchConfig: SearchConfig = {
  description: 'Example configuration',
  filters: {
    status: {
      type: 'single',
      label: 'Status',
      backendFieldName: 'statusLOV',
      fieldLocation: 'status',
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
            key: 'active',
            data: {
              value: 'active',
              label: 'Active',
            },
          },
        },
      },
    },
    age: {
      type: 'single',
      label: 'Age',
      backendFieldName: 'ageLOV',
      fieldLocation: 'age',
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
    designation: {
      type: 'single',
      label: 'Designation',
      backendFieldName: 'designationLOV',
      fieldLocation: 'designation',
      optionsConfig: {
        data: new ArrayDataProvider(
          [
            {
              label: 'CEO',
              value: 'CEO',
            },
            {
              label: 'President',
              value: 'President',
            },
            {
              label: 'Vice President',
              value: 'Vice President',
            },
          ],
          { keyAttributes: 'value' }
        ),
        defaultValue: {
          value: 'President',
          item: {
            key: 'President',
            data: {
              value: 'President',
              label: 'President',
            },
          },
        },
        keys: {
          value: 'value',
          label: 'label',
        },
      },
    },
    salary: {
      type: 'numericRange',
      label: 'Salaries',
      backendFieldName: 'salary',
      fieldLocation: 'salary',
      optionsConfig: {
        range: {
          start: 10000,
          end: 100000,
        },
      },
    },
    dateOfJoining: {
      type: 'dateRange',
      label: 'Join Date',
      backendFieldName: 'dateOfJoining',
      fieldLocation: 'dateOfJoining',
      optionsConfig: {
        range: {
          start: '2020-01-01',
          end: '2023-02-01',
        },
      },
    },
    keyword: {
      type: 'keyword',
      label: 'Keyword - er',
      backendFieldName: 'keyword',
      fieldLocation: 'keyword',
      optionsConfig: {
        text: 'er',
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
        defaultValue: {
          values: ['Male'],
          items: [
            {
              key: 'Male',
              data: {
                value: 'Male',
                label: 'Male',
              },
            },
          ],
        },
        keys: {
          value: 'value',
          label: 'label',
        },
      },
    },
  },
};

export const exampleSearchConfig2: SearchConfig = {
  description: 'Example configuration',
  filters: {
    age: {
      type: 'single',
      label: 'Age',
      backendFieldName: 'ageLOV',
      fieldLocation: 'age',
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
    salaryBigNum: {
      type: 'bigNumeric',
      label: 'Salary (Big Numeric)',
      backendFieldName: 'salary',
      fieldLocation: 'salary',
      optionsConfig: {
        range: {
          start: '000000000000000000000000000000000001',
          end: '100000000000000000000000000000000000',
        },
      },
    },
    toggle: {
      type: 'toggle',
      label: 'Vice President',
      backendFieldName: 'designationLOV',
      fieldLocation: 'designation',
      optionsConfig: {
        criteria: {
          op: '$eq',
          value: {
            designationLOV: 'Vice President',
          },
        },
      },
    },
  },
};
