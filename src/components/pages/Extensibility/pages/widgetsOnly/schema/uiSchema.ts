import type { UiSchema } from '@gbu/rapid-extensibility';

/**
 * This schema defines the UI layout of the defined controls, layouts, and widgets available in an application.
 *
 * See the UI Schema tab here -> https://jsonforms.io/examples/basic
 * More documentation -> https://jsonforms.io/docs/uischema/
 */
export const uiSchema = {
  type: 'RedwoodLayout',
  title: 'RedwoodLayout',
  options: {
    rows: 3,
    columns: '4',
    properties: {
      translations: {
        default: {},
      },
    },
  },
  elements: [
    {
      type: 'RichTextWidget',
      elements: [],
      options: {
        position: 0,
        properties: {
          translations: {
            default: {},
          },
        },
        markdown:
          '### Budalangi, Busia, and Mumias are the most at risk: \n * These regions have already experienced 6+ days of soil saturation \n * NDVI drops of 0.13 to 0.15 \n * Their flat topography and clay-heavy soils trap water, slowing drainage',
        columnSpan: 4,
        text: 'Rich text demo',
      },
      title: 'RichTextWidget',
    },
    {
      type: 'ChartWidget',
      elements: [],
      options: {
        position: 4,
        properties: {
          orientation: 'vertical',
          translations: {
            default: {},
          },
        },
        dataSource: [
          {
            id: 0,
            series: 'Series 1',
            group: 'Group A',
            value: 42,
          },
          {
            id: 1,
            series: 'Series 1',
            group: 'Group B',
            value: 34,
          },
          {
            id: 2,
            series: 'Series 2',
            group: 'Group A',
            value: 55,
          },
          {
            id: 3,
            series: 'Series 2',
            group: 'Group B',
            value: 30,
          },
          {
            id: 4,
            series: 'Series 3',
            group: 'Group A',
            value: 36,
          },
          {
            id: 5,
            series: 'Series 3',
            group: 'Group B',
            value: 50,
          },
          {
            id: 6,
            series: 'Series 4',
            group: 'Group A',
            value: 22,
          },
          {
            id: 7,
            series: 'Series 4',
            group: 'Group B',
            value: 46,
          },
          {
            id: 8,
            series: 'Series 5',
            group: 'Group A',
            value: 22,
          },
          {
            id: 9,
            series: 'Series 5',
            group: 'Group B',
            value: 46,
          },
        ],
        itemTemplate: 'barChart',
        columnSpan: 4,
      },
      title: 'ChartWidget',
    },
    {
      type: 'TableWidget',
      elements: [],
      options: {
        position: 8,
        columnSpan: 4,
        dataSource: [
          {
            id: 1,
            DepartmentId: 10,
            DepartmentName: 'Finance 9',
            LocationId: 300,
            ManagerId: 7001,
            StartDate: '2014-06-13',
            EmployeeCount: 335,
            Type: 'Sales',
            Currency: 'EUR',
            Primary: [],
            Rating: 3,
            TargetComplete: 90,
          },
          {
            id: 2,
            DepartmentId: 20,
            DepartmentName: 'Control And Credit 9',
            LocationId: 300,
            ManagerId: 7001,
            StartDate: '2019-09-10',
            EmployeeCount: 206,
            Type: 'HR',
            Currency: 'USD',
            Primary: [],
            Rating: 1,
            TargetComplete: 90,
          },
          {
            id: 3,
            DepartmentId: 30,
            DepartmentName: 'Purchasing 28',
            LocationId: 400,
            ManagerId: 6001,
            StartDate: '2021-01-03',
            EmployeeCount: 473,
            Type: 'HR',
            Currency: 'JPY',
            Primary: ['checked'],
            Rating: 3,
            TargetComplete: 50,
          },
          {
            id: 4,
            DepartmentId: 40,
            DepartmentName: 'Purchasing 27',
            LocationId: 400,
            ManagerId: 1001,
            StartDate: '2016-02-01',
            EmployeeCount: 369,
            Type: 'Finance',
            Currency: 'JPY',
            Primary: [],
            Rating: 5,
            TargetComplete: 80,
          },
          {
            id: 5,
            DepartmentId: 50,
            DepartmentName: 'Shipping 4',
            LocationId: 300,
            ManagerId: 2001,
            StartDate: '2014-07-31',
            EmployeeCount: 476,
            Type: 'HR',
            Currency: 'EUR',
            Primary: [],
            Rating: 2,
            TargetComplete: 90,
          },
        ],
        dataHeaderConfiguration: [
          {
            headerText: 'Department Id',
            field: 'DepartmentId',
            headerClassName: 'oj-sm-only-hide',
            className: 'oj-sm-only-hide',
            resizable: 'enabled',
            id: 'depId',
          },
          { headerText: 'Department Name', field: 'DepartmentName', resizable: 'enabled', id: 'depName' },
          {
            headerText: 'Location Id',
            field: 'LocationId',
            headerClassName: 'oj-sm-only-hide',
            className: 'oj-sm-only-hide',
            resizable: 'enabled',
            id: 'locId',
          },
          { headerText: 'Manager Id', field: 'ManagerId', resizable: 'enabled', id: 'manId' },
          {
            headerText: 'Employee Count',
            field: 'EmployeeCount',
            headerClassName: 'oj-md-down-hide',
            className: 'oj-md-down-hide',
            resizable: 'enabled',
            id: 'empCount',
          },
        ],
        rowTemplate: 'employmentInformation',
        text: '',
      },
    },
  ],
} as UiSchema;
