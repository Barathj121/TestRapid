import type { Configurations } from '@gbu/rapid-extensibility';

export const employeeColumns: Configurations = {
  employmentInformationColumns: {
    /**
     * Employment information table columns.
     *
     * @param root0 -
     * @param root0.locale - locale to translate to
     */
    configuration: async ({ locale }) => {
      return [
        {
          headerText: locale === 'de-DE' ? 'Abteilungs ID' : 'Department Id',
          field: 'DepartmentId',
          headerClassName: 'oj-sm-only-hide',
          className: 'oj-sm-only-hide',
          resizable: 'enabled',
          id: 'depId',
        },
        { headerText: locale === 'de-DE' ? 'Abteilungs Name' : 'Department Name', field: 'DepartmentName', resizable: 'enabled', id: 'depName' },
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
          headerText: locale === 'de-DE' ? 'Anzahl Angestellte' : 'Employee Count',
          field: 'EmployeeCount',
          headerClassName: 'oj-md-down-hide',
          className: 'oj-md-down-hide',
          resizable: 'enabled',
          id: 'empCount',
        },
      ];
    },
  },
  employeeColumns: {
    allowedFields: ['GbuTable'],
    /**
     * Example async function for table data.
     */
    configuration: async () => {
      return [
        {
          headerText: 'Employee Id',
          footerTemplate: 'revenueLabelTemplate',
          sortable: 'enabled',
          sortProperty: 'id',
          id: 'id',
        },
        {
          headerText: 'Employee Name',
          sortable: 'enabled',
          sortProperty: 'FirstName',
          id: 'name',
        },
        {
          headerText: 'Sales Revenue',
          footerTemplate: 'revenueTotalTemplate',
          sortProperty: 'Revenue',
          id: 'revenue',
        },
        { headerText: 'Rating', sortable: 'disabled', id: 'rating' },
        { headerText: 'Sales Target Achievement', sortable: 'disabled', id: 'target' },
      ];
    },
  },
};
