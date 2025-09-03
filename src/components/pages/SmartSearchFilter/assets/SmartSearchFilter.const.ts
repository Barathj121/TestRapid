import type { AggregateJsonMetadata, GbuSmartFilterSearchSuggestionDataProviderOptions, Suggestion } from '@gbu/rapid-models';
import * as ArrayDataProvider from 'ojs/ojarraydataprovider';
import { AggregationFilterDataProvider } from '@gbu/rapid-providers';
import { RESULT_FETCH_SIZE } from './SmartSearchFilter.config';
import type { CompanyEmployee } from './SmartSearchFilter.typeDef';
import 'ojs/ojdatetimepicker';
import 'ojs/ojcheckboxset';
import 'ojs/ojinputnumber';

/**
 * Advanced filter are filters that are shown by default at the top of the suggestion/recent/autocomplete popup dropdown.
 */
const ADVANCED_FILTERS: Suggestion[] = [
  {
    id: `designation|suggestion`,
    description: 'designation',
    category: 'suggestion',
    chips: [
      {
        count: 1,
        filter: 'designationLOV',
        label: 'Designation',
        value: 'CEO',
      },
    ],
  },
];

export const SUGGESTION_DATA_PROVIDER_CONFIGURATION: GbuSmartFilterSearchSuggestionDataProviderOptions<CompanyEmployee> = {
  pageId: 'pageId',
  key: 'email',
  suggestionAttributes: ['firstName', 'lastName', 'email'],
  fetchSize: RESULT_FETCH_SIZE,
  advancedFilters: ADVANCED_FILTERS,
};

const itemProperties: AggregateJsonMetadata = {
  type: 'array',
  description: 'List of filters for UI consumers.',
  discriminator: 'filter',
  polymorphicTypes: {
    ageLOV: {
      properties: {
        value: {
          type: 'string',
          labelHint: 'Age',
          readonly: false,
          componentType: 'oj-radioset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: ArrayDataProvider,
            parameters: [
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
              {
                keyAttributes: 'value',
              },
            ],
          },
        },
      },
    },
    statusLOV: {
      properties: {
        value: {
          type: 'string',
          labelHint: 'Status',
          readonly: false,
          componentType: 'oj-radioset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: AggregationFilterDataProvider,
            parameters: [
              [],
              {
                keyAttributes: 'value',
              },
            ],
          },
          required: true,
        },
      },
    },
    designationLOV: {
      properties: {
        value: {
          type: 'array',
          labelHint: 'Title',
          readonly: false,
          componentType: 'oj-radioset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: ArrayDataProvider,
            parameters: [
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
              {
                keyAttributes: 'value',
              },
            ],
          },
          required: true,
        },
      },
    },
    genderLOV: {
      properties: {
        value: {
          type: 'array',
          labelHint: 'Gender',
          readonly: false,
          componentType: 'oj-checkboxset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: ArrayDataProvider,
            parameters: [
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
              {
                keyAttributes: 'value',
              },
            ],
          },
          required: true,
        },
      },
    },
    gender: {
      properties: {
        value: {
          type: 'array',
          labelHint: 'Gender',
          readonly: false,
          componentType: 'oj-checkboxset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: ArrayDataProvider,
            parameters: [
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
              {
                keyAttributes: 'value',
              },
            ],
          },
          required: true,
        },
      },
    },
    salaryInputRange: {
      properties: {
        value: {
          type: 'object',
          labelHint: 'Salary',
          readonly: false,
          properties: {
            'gte-x-hints': {
              labelHint: 'Start Range',
              componentType: 'oj-input-number',
              required: true,
              type: 'number',
            },
            'lte-x-hints': {
              labelHint: 'End Range',
              componentType: 'oj-input-number',
              required: true,
              type: 'number',
            },
          },
        },
      },
    },
    salary: {
      properties: {
        value: {
          type: 'object',
          labelHint: 'Salary',
          readonly: false,
          properties: {
            gte: {
              labelHint: 'Start Range',
              componentType: 'oj-input-number',
              required: true,
              type: 'number',
            },
            lte: {
              labelHint: 'End Range',
              componentType: 'oj-input-number',
              required: true,
              type: 'number',
            },
          },
        },
      },
    },
    dateOfJoinRangeInput: {
      properties: {
        value: {
          type: 'object',
          labelHint: 'Join Date',
          readonly: false,
          properties: {
            'gte-x-hints': {
              labelHint: 'Start',
              componentType: 'oj-input-date',
              required: true,
              type: 'string',
            },
            'lte-x-hints': {
              labelHint: 'End',
              componentType: 'oj-input-date',
              required: true,
              type: 'string',
            },
          },
        },
      },
    },
    dateOfJoining: {
      properties: {
        value: {
          type: 'object',
          labelHint: 'Join Date',
          readonly: false,
          properties: {
            gte: {
              labelHint: 'Start',
              componentType: 'oj-input-date',
              required: true,
              type: 'string',
            },
            lte: {
              labelHint: 'End',
              componentType: 'oj-input-date',
              required: true,
              type: 'string',
            },
          },
        },
      },
    },
    designation: {
      properties: {
        value: {
          type: 'array',
          labelHint: 'Title',
          readonly: false,
          componentType: 'oj-checkboxset',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
          dataProvider: {
            factory: ArrayDataProvider,
            parameters: [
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
              {
                keyAttributes: 'value',
              },
            ],
          },
          required: true,
        },
      },
    },
  },
  labelHint: 'items',
  properties: {
    filter: {
      type: 'string',
      description: 'Defines a unique filter within a smart query.  The value is used as the discriminator for a polymorphic collection of filters.',
      optionsKeys: {
        value: 'value',
        label: 'label',
      },
      labelHint: 'filter',
      required: true,
      readonly: true,
    },
    label: {
      type: 'string',
      description: 'Localized human readable name given to describe the filter.',
      labelHint: 'label',
      required: true,
      readonly: true,
    },
    count: {
      type: 'integer',
      description: 'Aggregate count associated with some types filters.',
      labelHint: 'count',
      readonly: true,
    },
  },
};

export const FILTER_METADATA: AggregateJsonMetadata = {
  type: 'object',
  labelHint: 'SmartSearchResponse',
  properties: {
    items: itemProperties,
  },
};

/**
 * Defines different kinds of colors
 */
type ColorType = 'orange' | 'green' | 'teal' | 'blue' | 'slate' | 'neutral' | 'mauve' | 'pink' | 'purple' | 'lilac' | 'gray' | 'red' | 'forest';

/**
 * Generates a cool color for the avatar
 *
 * @returns color
 */
export const backgroundColor = (): ColorType => {
  const colors = ['orange', 'green', 'teal', 'blue', 'slate', 'mauve', 'pink', 'purple', 'lilac', 'gray', 'red', 'forest'];
  return colors[Math.floor(Math.random() * colors.length)] as ColorType;
};
