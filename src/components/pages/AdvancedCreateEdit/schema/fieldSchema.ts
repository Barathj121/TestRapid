export const fieldSchema = {
  type: 'object',
  properties: {
    RequisitioningBU: {
      type: 'string',
    },
    PreparerId: {
      type: 'number',
    },
    ExternallyManagedFlag: {
      type: 'boolean',
    },
    ApprovedById: {
      type: 'number',
    },
    Description: {
      type: 'string',
    },
    RequisitioningBUId: {
      type: 'number',
    },
    Preparer: {
      type: 'string',
    },
    PreparerEmail: {
      type: 'string',
    },
    DocumentStatus: {
      type: 'string',
      title: 'Document Status',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'Incomplete', title: 'Incomplete' },
          { const: 'Complete', title: 'Complete' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    SubmissionDate: {
      type: 'string',
      title: 'Submission Date',
      options: {
        format: 'date',
      },
    },
    ApprovedDate: {
      type: 'string',
      title: 'Approved Date',
      options: {
        format: 'date',
      },
    },
    FunctionalCurrencyCode: {
      type: 'string',
      title: 'Currency',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'USD', title: 'USD' },
          { const: 'EUR', title: 'EUR' },
          { const: 'MXN', title: 'MXN' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    InternalTransferFlag: {
      type: 'boolean',
    },
  },
  required: ['RequisitioningBU', 'PreparerId', 'ExternallyManagedFlag', 'ApprovedById', 'Description', 'RequisitioningBUId'],
};
