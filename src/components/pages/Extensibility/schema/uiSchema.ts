import type { UiSchema } from '@gbu/rapid-extensibility';

/**
 * This schema defines the UI layout of the defined controls, layouts, and widgets available in an application.
 *
 * See the UI Schema tab here -> https://jsonforms.io/examples/basic
 * More documentation -> https://jsonforms.io/docs/uischema/
 */
export const uiSchema = {
  type: 'RedwoodLayout',
  elements: [
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 0,
        properties: {
          translations: {
            'en-US': {},
          },
        },
        text: 'About me',
        columnSpan: '4',
        rowSpan: '1',
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/avatarTextarea',
      options: {
        format: 'avatar-textarea',
        position: 4,
        columnSpan: 4,
        rowSpan: '1',
        properties: {
          translations: {
            'en-US': {},
            default: {},
          },
        },
        locale: 'default',
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 16,
        text: 'Personal information - first-name, middle-name, last-name or title i.e. information that relates to a specific person',
        columnSpan: 4,
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/firstName',
      options: {
        position: 20,
        properties: {
          binaryProperties: ['required'],
          labelEdge: 'inside',
          translations: {
            'de-DE': {
              placeholder: 'Vorname Tipp (uischema)',
              labelHint: 'Vorname (uischema)',
            },
          },
        },
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/middleName',
      options: {
        position: 22,
        columnSpan: 2,
        rowSpan: '1',
        properties: {
          'aria-label': 'personal middle name',
          'data-testid': 'dataTestId1',
          labelHint: '',
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/lastName',
      options: {
        position: 24,
        columnSpan: 2,
        properties: {
          binaryProperties: ['required'],
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/title',
      options: {
        format: 'combobox-one',
        position: 26,
        columnSpan: 2,
        rowSpan: '1',
        properties: {
          'data-testid': 'dataTestIdTitle',
          labelHint: '',
          binaryProperties: ['required'],
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/previousLastName',
      options: {
        position: 28,
        properties: {
          'data-testid': 'dataTestId2',
        },
        columnSpan: 2,
      },
      rule: {
        effect: 'HIDE',
        condition: {
          scope: '#/properties/title',
          schema: {
            enum: ['Mr.', 'Ms.'],
          },
        },
      },
    },
    {
      type: 'RichTextWidget',
      elements: [],
      options: {
        position: 8,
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
        position: 12,
        properties: {
          orientation: 'vertical',
          translations: {
            default: {},
          },
        },
        source: 'barChart',
        itemTemplate: 'barChart',
        columnSpan: 4,
      },
      title: 'ChartWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/preferredName',
      options: {
        position: 30,
        columnSpan: 2,
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 32,
        columnSpan: 4,
        rowSpan: '1',
        text: 'Biographical information',
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'ListViewWidget',
      elements: [],
      options: {
        position: 36,
        columnSpan: 4,
        source: 'listView',
        itemTemplate: 'listView',
        itemActionEvent: 'listViewItemAction',
      },
      title: 'ListViewWidget',
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 40,
        columnSpan: 4,
        rowSpan: '1',
        text: 'Demographic information',
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/country',
      options: {
        format: 'combobox-one',
        position: 44,
        properties: {
          'data-testid': 'dataTestIdCountry',
          labelEdge: '',
          binaryProperties: ['required'],
        },
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/maritalStatus',
      options: {
        format: 'radio',
        position: 46,
        properties: {
          labelEdge: '',
        },
        columnSpan: 2,
        direction: 'row',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/maritalStatusChangeDate',
      options: {
        format: 'date',
        position: 48,
        columnSpan: 2,
      },
      rule: {
        effect: 'ENABLE',
        condition: {
          type: 'OR',
          conditions: [
            {
              schema: {
                const: 'married',
              },
              scope: '#/properties/maritalStatus',
            },
            {
              schema: {
                const: 'widow',
              },
              scope: '/properties/maritalStatus',
            },
          ],
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/startDate',
      options: {
        format: 'date',
        position: 50,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/ethnicity',
      options: {
        position: 52,
        columnSpan: 2,
        rowSpan: '1',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/gender',
      options: {
        format: 'radio',
        position: 54,
        columnSpan: 2,
        direction: 'row',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/highestEducationLevel',
      options: {
        position: 56,
        columnSpan: 2,
        rowSpan: '1',
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 60,
        text: 'National identifier',
        columnSpan: 4,
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/nationalIdentifiers/properties/countryNationalIdentifier',
      options: {
        position: 64,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/nationalIdentifiers/properties/socialSecurityNumber',
      options: {
        position: 66,
        columnSpan: 2,
        rowSpan: '1',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/nationalIdentifiers/properties/expirationDate',
      options: {
        format: 'date',
        position: 68,
        columnSpan: 2,
      },
      rule: {
        effect: 'HIDE',
        condition: {
          type: 'LEAF',
          scope: '#/properties/country',
          expectedValue: 'United States of America',
        },
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 72,
        columnSpan: 4,
        rowSpan: '1',
        text: 'Employment information',
        source: '',
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'TableWidget',
      elements: [],
      options: {
        position: 76,
        columnSpan: 4,
        source: 'employmentInformation',
        headerConfiguration: 'employmentInformationColumns',
        rowTemplate: 'employmentInformation',
        text: '',
      },
      title: 'TableWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/employmentStartDate',
      options: {
        format: 'date',
        position: 80,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/legalEmployer',
      options: {
        position: 82,
        columnSpan: 2,
        rowSpan: '1',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/businessTitle',
      options: {
        position: 84,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/employmentType',
      options: {
        format: 'radio',
        position: 86,
        columnSpan: 2,
        direction: 'row',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/employeeId',
      options: {
        position: 88,
        columnSpan: 2,
      },
      rule: {
        effect: 'ENABLE',
        condition: {
          scope: '#/properties/employmentType',
          schema: {
            const: 'regular',
          },
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/agreeEmploymentDetailsStorage',
      options: {
        format: 'checkbox',
        position: 92,
        properties: {
          translations: {
            'en-US': {
              labelHint: '',
              placeholder: '',
            },
          },
        },
        columnSpan: 4,
        rowSpan: '1',
      },
      rule: {
        effect: 'ENABLE',
        condition: {
          scope: '#/properties/employmentType',
          schema: {
            const: 'regular',
          },
        },
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 96,
        text: 'Contact information',
        columnSpan: 4,
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/homePhoneNumber',
      options: {
        position: 100,
        properties: {
          translations: {
            'en-US': {},
          },
        },
        columnSpan: 1,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/homeEmail',
      options: {
        position: 102,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/workPhoneNumber',
      options: {
        position: 101,
        properties: {
          translations: {
            'en-US': {},
          },
        },
        columnSpan: 1,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/workEmail',
      options: {
        position: 104,
        columnSpan: 2,
        rowSpan: '1',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/homeAddress',
      options: {
        format: 'multi',
        position: 108,
        columnSpan: 2,
        rowSpan: 2,
        properties: {
          translations: {
            'en-US': {},
          },
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/officeAddress',
      options: {
        format: 'multi',
        position: 106,
        properties: {
          translations: {
            'en-US': {},
          },
        },
        columnSpan: 2,
        rowSpan: '2',
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 116,
        text: 'Manufacturing information',
        columnSpan: 4,
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/manufacturingFirm',
      options: {
        position: 120,
        columnSpan: 4,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/url',
      options: {
        position: 124,
        columnSpan: 4,
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 128,
        columnSpan: 4,
        rowSpan: '1',
        text: 'Family and emergency contacts',
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/contactFirstName',
      options: {
        position: 132,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactMiddleName',
      options: {
        position: 134,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactLastName',
      options: {
        position: 136,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactTitle',
      options: {
        format: 'combobox-one',
        position: 138,
        columnSpan: 2,
        rowSpan: '1',
        properties: {
          'data-testid': 'dataTestIdContactTitle',
          labelHint: '',
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactDateOfBirth',
      options: {
        format: 'date',
        position: 140,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactNumber',
      options: {
        position: 142,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/disabilityType',
      options: {
        format: 'combobox-one',
        position: 144,
        columnSpan: 2,
        rowSpan: '1',
        properties: {
          'data-testid': 'dataTestIdContactDisability',
          labelHint: '',
        },
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactStartDateOfRelationship',
      options: {
        format: 'date',
        position: 146,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/contactResidingAddress',
      options: {
        format: 'multi',
        position: 148,
        columnSpan: 2,
        rowSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/isEmergencyContact',
      options: {
        format: 'checkbox',
        position: 150,
        columnSpan: 2,
      },
    },
    {
      type: 'HeadingSeparatorWidget',
      elements: [],
      options: {
        position: 156,
        text: 'Voluntary self-disclosure of disability',
        columnSpan: 4,
      },
      title: 'HeadingSeparatorWidget',
    },
    {
      type: 'Control',
      scope: '#/properties/agreeToDisclose',
      options: {
        format: 'checkbox',
        position: 160,
        columnSpan: 2,
      },
    },
    {
      type: 'Control',
      scope: '#/properties/disabilityType',
      options: {
        format: 'combobox-one',
        position: 164,
        properties: {
          'data-testid': 'dataTestIdDisability',
          labelHint: '',
        },
        columnSpan: 2,
        rowSpan: '1',
      },
      rule: {
        effect: 'ENABLE',
        condition: {
          scope: '#/properties/agreeToDisclose',
          schema: {
            const: ['yes'],
          },
        },
      },
    },
  ],
  default: {
    type: 'RedwoodLayout',
    elements: [
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 0,
          properties: {
            translations: {
              'en-US': {},
            },
          },
          text: 'About me',
          columnSpan: '4',
          rowSpan: '1',
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/avatarTextarea',
        options: {
          format: 'avatar-textarea',
          position: 4,
          columnSpan: 4,
          rowSpan: '1',
          properties: {
            translations: {
              'en-US': {},
            },
          },
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 8,
          properties: {},
          text: 'Personal information - first-name, middle-name, last-name or title i.e. information that relates to a specific person',
          columnSpan: 4,
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/firstName',
        options: {
          position: 12,
          properties: {
            translations: {
              'de-DE': {
                placeholder: 'Vorname Tipp (uischema)',
                labelHint: 'Vorname (uischema)',
              },
            },
          },
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/middleName',
        options: {
          position: 14,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/lastName',
        options: {
          position: 16,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/title',
        options: {
          format: 'combobox-one',
          position: 18,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/previousLastName',
        options: {
          position: 20,
          properties: {},
          columnSpan: 2,
        },
        rule: {
          effect: 'HIDE',
          condition: {
            scope: '#/properties/title',
            schema: {
              enum: ['Mr.', 'Ms.'],
            },
          },
        },
      },
      {
        type: 'Control',
        scope: '#/properties/preferredName',
        options: {
          position: 22,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 24,
          columnSpan: 4,
          rowSpan: '1',
          text: 'Biographical information',
          properties: {},
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'ListViewWidget',
        elements: [],
        options: {
          position: 28,
          properties: {},
          columnSpan: 4,
          source: 'listView',
          itemTemplate: 'listView',
        },
        title: 'ListViewWidget',
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 32,
          properties: {},
          columnSpan: 4,
          rowSpan: '1',
          text: 'Demographic information',
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/country',
        options: {
          format: 'combobox-one',
          position: 36,
          properties: {
            labelEdge: '',
          },
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/maritalStatus',
        options: {
          format: 'radio',
          position: 38,
          properties: {
            labelEdge: '',
          },
          columnSpan: 2,
          direction: 'row',
        },
      },
      {
        type: 'Control',
        scope: '#/properties/maritalStatusChangeDate',
        options: {
          format: 'date',
          position: 40,
          properties: {},
          columnSpan: 2,
        },
        rule: {
          effect: 'ENABLE',
          condition: {
            type: 'OR',
            conditions: [
              {
                schema: {
                  const: 'married',
                },
                scope: '#/properties/maritalStatus',
              },
              {
                schema: {
                  const: 'widow',
                },
                scope: '/properties/maritalStatus',
              },
            ],
          },
        },
      },
      {
        type: 'Control',
        scope: '#/properties/startDate',
        options: {
          format: 'date',
          position: 42,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/ethnicity',
        options: {
          position: 44,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/gender',
        options: {
          format: 'radio',
          position: 46,
          properties: {},
          columnSpan: 2,
          direction: 'row',
        },
      },
      {
        type: 'Control',
        scope: '#/properties/highestEducationLevel',
        options: {
          position: 48,
          properties: {},
          columnSpan: 2,
          rowSpan: '1',
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 52,
          properties: {},
          text: 'National identifier',
          columnSpan: 4,
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/countryNationalIdentifier',
        options: {
          position: 56,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/socialSecurityNumber',
        options: {
          position: 58,
          properties: {},
          columnSpan: 2,
          rowSpan: '1',
        },
      },
      {
        type: 'Control',
        scope: '#/properties/expirationDate',
        options: {
          format: 'date',
          position: 60,
          properties: {},
          columnSpan: 2,
        },
        rule: {
          effect: 'HIDE',
          condition: {
            type: 'LEAF',
            scope: '#/properties/country',
            expectedValue: 'United States of America',
          },
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 64,
          columnSpan: 4,
          rowSpan: '1',
          text: 'Employment information',
          properties: {},
          source: '',
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'TableWidget',
        elements: [],
        options: {
          position: 68,
          properties: {},
          columnSpan: 4,
          source: 'employmentInformation',
          headerConfiguration: 'employmentInformationColumns',
          rowTemplate: 'employmentInformation',
          text: '',
        },
        title: 'TableWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/employmentStartDate',
        options: {
          format: 'date',
          position: 72,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/legalEmployer',
        options: {
          position: 74,
          properties: {},
          columnSpan: 2,
          rowSpan: '1',
        },
      },
      {
        type: 'Control',
        scope: '#/properties/businessTitle',
        options: {
          position: 76,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/employmentType',
        options: {
          format: 'radio',
          position: 78,
          properties: {},
          columnSpan: 2,
          direction: 'row',
        },
      },
      {
        type: 'Control',
        scope: '#/properties/employeeId',
        options: {
          position: 80,
          properties: {},
          columnSpan: 2,
        },
        rule: {
          effect: 'ENABLE',
          condition: {
            scope: '#/properties/employmentType',
            schema: {
              const: 'regular',
            },
          },
        },
      },
      {
        type: 'Control',
        scope: '#/properties/agreeEmploymentDetailsStorage',
        options: {
          format: 'checkbox',
          position: 84,
          properties: {
            translations: {
              'en-US': {
                labelHint: '',
                placeholder: '',
              },
            },
          },
          columnSpan: 4,
          rowSpan: '1',
          translateLabel: '',
          translateHint: '',
        },
        rule: {
          effect: 'ENABLE',
          condition: {
            scope: '#/properties/employmentType',
            schema: {
              const: 'regular',
            },
          },
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 88,
          properties: {},
          text: 'Contact information',
          columnSpan: 4,
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/homePhoneNumber',
        options: {
          position: 92,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/homeEmail',
        options: {
          position: 94,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/workPhoneNumber',
        options: {
          position: 96,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/workEmail',
        options: {
          position: 98,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/homeAddress',
        options: {
          format: 'multi',
          position: 100,
          columnSpan: 2,
          rowSpan: 2,
          properties: {
            translations: {
              'en-US': {},
            },
          },
        },
      },
      {
        type: 'Control',
        scope: '#/properties/officeAddress',
        options: {
          format: 'multi',
          position: 102,
          properties: {
            translations: {
              'en-US': {},
            },
          },
          columnSpan: 2,
          rowSpan: '2',
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 108,
          properties: {},
          text: 'Manufacturing information',
          columnSpan: 4,
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/manufacturingFirm',
        options: {
          position: 112,
          properties: {},
          columnSpan: 4,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/url',
        options: {
          position: 116,
          properties: {},
          columnSpan: 4,
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 120,
          properties: {},
          columnSpan: 4,
          rowSpan: '1',
          text: 'Family and emergency contacts',
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/contactFirstName',
        options: {
          position: 124,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactMiddleName',
        options: {
          position: 126,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactLastName',
        options: {
          position: 128,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactTitle',
        options: {
          format: 'combobox-one',
          position: 130,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactDateOfBirth',
        options: {
          format: 'date',
          position: 132,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactNumber',
        options: {
          position: 134,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/disabilityType',
        options: {
          format: 'combobox-one',
          position: 136,
          columnSpan: 2,
          rowSpan: '1',
          properties: {},
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactStartDateOfRelationship',
        options: {
          format: 'date',
          position: 138,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/contactResidingAddress',
        options: {
          format: 'multi',
          position: 140,
          properties: {},
          columnSpan: 2,
          rowSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/isEmergencyContact',
        options: {
          format: 'checkbox',
          position: 142,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'HeadingSeparatorWidget',
        elements: [],
        options: {
          position: 148,
          properties: {},
          text: 'Voluntary self-disclosure of disability',
          columnSpan: 4,
        },
        title: 'HeadingSeparatorWidget',
      },
      {
        type: 'Control',
        scope: '#/properties/agreeToDisclose',
        options: {
          format: 'checkbox',
          position: 152,
          properties: {},
          columnSpan: 2,
        },
      },
      {
        type: 'Control',
        scope: '#/properties/disabilityType',
        options: {
          format: 'combobox-one',
          position: 156,
          properties: {},
          columnSpan: 2,
          rowSpan: '1',
        },
        rule: {
          effect: 'ENABLE',
          condition: {
            scope: '#/properties/agreeToDisclose',
            schema: {
              const: ['yes'],
            },
          },
        },
      },
    ],
    default: {
      type: 'RedwoodLayout',
      elements: [
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 0,
            properties: {},
            text: 'About me',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/avatarTextarea',
          options: {
            format: 'avatar-textarea',
            position: 8,
            columnSpan: 4,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 16,
            properties: {},
            text: 'Personal information - first-name, middle-name, last-name or title i.e. information that relates to a specific person',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/firstName',
          options: {
            position: 24,
            properties: {
              translations: {
                'de-DE': {
                  placeholder: 'Vorname Tipp (uischema)',
                  labelHint: 'Vorname (uischema)',
                },
              },
            },
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/middleName',
          options: {
            position: 28,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/lastName',
          options: {
            position: 32,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/title',
          options: {
            format: 'combobox-one',
            position: 36,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/previousLastName',
          options: {
            position: 40,
            properties: {},
            columnSpan: 2,
          },
          rule: {
            effect: 'HIDE',
            condition: {
              scope: '#/properties/title',
              schema: {
                enum: ['Mr.', 'Ms.'],
              },
            },
          },
        },
        {
          type: 'Control',
          scope: '#/properties/preferredName',
          options: {
            position: 44,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 48,
            columnSpan: 4,
            rowSpan: '1',
            text: 'Biographical information',
            properties: {},
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'ListViewWidget',
          elements: [],
          options: {
            position: 56,
            properties: {},
            columnSpan: 4,
            source: 'listView',
            itemTemplate: 'listView',
          },
          title: 'ListViewWidget',
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 64,
            properties: {},
            columnSpan: 4,
            rowSpan: '1',
            text: 'Demographic information',
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/country',
          options: {
            format: 'combobox-one',
            position: 72,
            properties: {
              labelEdge: '',
            },
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/maritalStatus',
          options: {
            format: 'radio',
            position: 76,
            properties: {
              labelEdge: '',
            },
            columnSpan: 2,
            direction: 'row',
          },
        },
        {
          type: 'Control',
          scope: '#/properties/maritalStatusChangeDate',
          options: {
            format: 'date',
            position: 80,
            properties: {},
            columnSpan: 2,
          },
          rule: {
            effect: 'ENABLE',
            condition: {
              type: 'OR',
              conditions: [
                {
                  schema: {
                    const: 'married',
                  },
                  scope: '#/properties/maritalStatus',
                },
                {
                  schema: {
                    const: 'widow',
                  },
                  scope: '/properties/maritalStatus',
                },
              ],
            },
          },
        },
        {
          type: 'Control',
          scope: '#/properties/startDate',
          options: {
            format: 'date',
            position: 84,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/ethnicity',
          options: {
            position: 88,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/gender',
          options: {
            format: 'radio',
            position: 92,
            properties: {},
            columnSpan: 2,
            direction: 'row',
          },
        },
        {
          type: 'Control',
          scope: '#/properties/highestEducationLevel',
          options: {
            position: 96,
            properties: {},
            columnSpan: 2,
            rowSpan: '1',
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 104,
            properties: {},
            text: 'National identifier',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/countryNationalIdentifier',
          options: {
            position: 112,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/socialSecurityNumber',
          options: {
            position: 116,
            properties: {},
            columnSpan: 2,
            rowSpan: '1',
          },
        },
        {
          type: 'Control',
          scope: '#/properties/expirationDate',
          options: {
            format: 'date',
            position: 120,
            properties: {},
            columnSpan: 2,
          },
          rule: {
            effect: 'HIDE',
            condition: {
              type: 'LEAF',
              scope: '#/properties/country',
              expectedValue: 'United States of America',
            },
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 128,
            columnSpan: 4,
            rowSpan: '1',
            text: 'Employment information',
            properties: {},
            source: '',
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'TableWidget',
          elements: [],
          options: {
            position: 136,
            properties: {},
            columnSpan: 4,
            source: 'employmentInformation',
            headerConfiguration: 'employmentInformationColumns',
            rowTemplate: 'employmentInformation',
            text: '',
          },
          title: 'TableWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/employmentStartDate',
          options: {
            format: 'date',
            position: 148,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/legalEmployer',
          options: {
            position: 152,
            properties: {},
            columnSpan: 2,
            rowSpan: '1',
          },
        },
        {
          type: 'Control',
          scope: '#/properties/businessTitle',
          options: {
            position: 156,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/employmentType',
          options: {
            format: 'radio',
            position: 160,
            properties: {},
            columnSpan: 2,
            direction: 'row',
          },
        },
        {
          type: 'Control',
          scope: '#/properties/employeeId',
          options: {
            position: 164,
            properties: {},
            columnSpan: 2,
          },
          rule: {
            effect: 'ENABLE',
            condition: {
              scope: '#/properties/employmentType',
              schema: {
                const: 'regular',
              },
            },
          },
        },
        {
          type: 'Control',
          scope: '#/properties/agreeEmploymentDetailsStorage',
          options: {
            format: 'checkbox',
            position: 168,
            properties: {},
            columnSpan: 2,
            rowSpan: '1',
          },
          rule: {
            effect: 'ENABLE',
            condition: {
              scope: '#/properties/employmentType',
              schema: {
                const: 'regular',
              },
            },
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 176,
            properties: {},
            text: 'Contact information',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/homePhoneNumber',
          options: {
            position: 184,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/homeEmail',
          options: {
            position: 188,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/workPhoneNumber',
          options: {
            position: 192,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/workEmail',
          options: {
            position: 196,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/homeAddress',
          options: {
            format: 'multi',
            position: 200,
            columnSpan: 2,
            rowSpan: 2,
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/officeAddress',
          options: {
            format: 'multi',
            position: 204,
            properties: {},
            columnSpan: 2,
            rowSpan: 2,
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 216,
            properties: {},
            text: 'Manufacturing information',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/manufacturingFirm',
          options: {
            position: 224,
            properties: {},
            columnSpan: 4,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/url',
          options: {
            position: 232,
            properties: {},
            columnSpan: 4,
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 240,
            properties: {},
            columnSpan: 4,
            rowSpan: '1',
            text: 'Family and emergency contacts',
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/contactFirstName',
          options: {
            position: 248,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactMiddleName',
          options: {
            position: 252,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactLastName',
          options: {
            position: 256,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactTitle',
          options: {
            format: 'combobox-one',
            position: 260,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactDateOfBirth',
          options: {
            format: 'date',
            position: 264,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactNumber',
          options: {
            position: 268,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/disabilityType',
          options: {
            format: 'combobox-one',
            position: 272,
            columnSpan: 2,
            rowSpan: '1',
            properties: {},
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactStartDateOfRelationship',
          options: {
            format: 'date',
            position: 276,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/contactResidingAddress',
          options: {
            format: 'multi',
            position: 280,
            properties: {},
            columnSpan: 2,
            rowSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/isEmergencyContact',
          options: {
            format: 'checkbox',
            position: 284,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'HeadingSeparatorWidget',
          elements: [],
          options: {
            position: 296,
            properties: {},
            text: 'Voluntary self-disclosure of disability',
            columnSpan: 4,
          },
          title: 'HeadingSeparatorWidget',
        },
        {
          type: 'Control',
          scope: '#/properties/agreeToDisclose',
          options: {
            format: 'checkbox',
            position: 304,
            properties: {},
            columnSpan: 2,
          },
        },
        {
          type: 'Control',
          scope: '#/properties/disabilityType',
          options: {
            format: 'combobox-one',
            position: 312,
            properties: {},
            columnSpan: 2,
            rowSpan: '1',
          },
          rule: {
            effect: 'ENABLE',
            condition: {
              scope: '#/properties/agreeToDisclose',
              schema: {
                const: ['yes'],
              },
            },
          },
        },
      ],
      default: {
        type: 'RedwoodLayout',
        elements: [
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 0,
              properties: {},
              text: 'About me',
              columnSpan: 4,
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'Control',
            scope: '#/properties/avatarTextarea',
            options: {
              format: 'avatar-textarea',
              position: 8,
              columnSpan: 4,
              rowSpan: '1',
              properties: {},
            },
          },
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 16,
              properties: {},
              text: 'Personal information - first-name, middle-name, last-name or title i.e. information that relates to a specific person',
              columnSpan: 4,
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'Control',
            scope: '#/properties/firstName',
            options: {
              position: 24,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/middleName',
            options: {
              position: 28,
              columnSpan: 2,
              rowSpan: '1',
              properties: {},
            },
          },
          {
            type: 'Control',
            scope: '#/properties/lastName',
            options: {
              position: 32,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/title',
            options: {
              format: 'combobox-one',
              position: 36,
              columnSpan: 2,
              rowSpan: '1',
              properties: {},
            },
          },
          {
            type: 'Control',
            scope: '#/properties/previousLastName',
            options: {
              position: 40,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/preferredName',
            options: {
              position: 44,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 48,
              columnSpan: 4,
              rowSpan: '1',
              text: 'Biographical information',
              properties: {},
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'ListViewWidget',
            elements: [],
            options: {
              position: 56,
              properties: {},
              columnSpan: 4,
              source: 'listView',
              itemTemplate: 'listView',
            },
            title: 'ListViewWidget',
          },
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 64,
              properties: {},
              columnSpan: 4,
              rowSpan: '1',
              text: 'Demographic information',
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'Control',
            scope: '#/properties/country',
            options: {
              format: 'combobox-one',
              position: 72,
              properties: {
                labelEdge: '',
              },
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/maritalStatus',
            options: {
              format: 'radio',
              position: 76,
              properties: {
                labelEdge: '',
              },
              columnSpan: 2,
              direction: 'row',
            },
          },
          {
            type: 'Control',
            scope: '#/properties/maritalStatusChangeDate',
            options: {
              format: 'date',
              position: 80,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/startDate',
            options: {
              format: 'date',
              position: 84,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/ethnicity',
            options: {
              position: 88,
              columnSpan: 2,
              rowSpan: '1',
              properties: {},
            },
          },
          {
            type: 'Control',
            scope: '#/properties/gender',
            options: {
              format: 'radio',
              position: 92,
              properties: {},
              columnSpan: 2,
              direction: 'row',
            },
          },
          {
            type: 'Control',
            scope: '#/properties/highestEducationLevel',
            options: {
              position: 96,
              properties: {},
              columnSpan: 2,
              rowSpan: '1',
            },
          },
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 104,
              properties: {},
              text: 'National identifier',
              columnSpan: 4,
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'Control',
            scope: '#/properties/countryNationalIdentifier',
            options: {
              position: 112,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'Control',
            scope: '#/properties/socialSecurityNumber',
            options: {
              position: 116,
              properties: {},
              columnSpan: 2,
              rowSpan: '1',
            },
          },
          {
            type: 'Control',
            scope: '#/properties/expirationDate',
            options: {
              format: 'date',
              position: 120,
              properties: {},
              columnSpan: 2,
            },
          },
          {
            type: 'HeadingSeparatorWidget',
            elements: [],
            options: {
              position: 128,
              columnSpan: 4,
              rowSpan: '1',
              text: 'Employment information',
              properties: {},
              source: '',
            },
            title: 'HeadingSeparatorWidget',
          },
          {
            type: 'TableWidget',
            elements: [],
            options: {
              position: 136,
              properties: {},
              columnSpan: 4,
              source: 'employmentInformation',
              headerConfiguration: 'employmentInformationColumns',
              rowTemplate: 'employmentInformation',
              text: '',
            },
            title: 'TableWidget',
          },
        ],
        default: {
          type: 'RedwoodLayout',
          elements: [
            {
              type: 'HeadingSeparatorWidget',
              elements: [],
              options: {
                position: 0,
                properties: {},
                text: 'About me',
                columnSpan: 4,
              },
              title: 'HeadingSeparatorWidget',
            },
            {
              type: 'Control',
              scope: '#/properties/avatarTextarea',
              options: {
                format: 'avatar-textarea',
                position: 8,
                columnSpan: 4,
                rowSpan: '1',
                properties: {},
              },
            },
            {
              type: 'HeadingSeparatorWidget',
              elements: [],
              options: {
                position: 16,
                properties: {},
                text: 'Personal information - first-name, middle-name, last-name or title i.e. information that relates to a specific person',
                columnSpan: 4,
              },
              title: 'HeadingSeparatorWidget',
            },
            {
              type: 'Control',
              scope: '#/properties/firstName',
              options: {
                position: 24,
                properties: {},
                columnSpan: 2,
              },
            },
            {
              type: 'Control',
              scope: '#/properties/middleName',
              options: {
                position: 28,
                columnSpan: 2,
                rowSpan: '1',
                properties: {},
              },
            },
            {
              type: 'Control',
              scope: '#/properties/lastName',
              options: {
                position: 32,
                properties: {},
                columnSpan: 2,
              },
            },
            {
              type: 'Control',
              scope: '#/properties/title',
              options: {
                format: 'combobox-one',
                position: 36,
                columnSpan: 2,
                rowSpan: '1',
                properties: {},
              },
            },
            {
              type: 'Control',
              scope: '#/properties/previousLastName',
              options: {
                position: 40,
                properties: {},
                columnSpan: 2,
              },
              rule: {
                effect: 'SHOW',
                condition: {
                  scope: '#/properties/title',
                  schema: {
                    const: ['mrs'],
                  },
                },
              },
            },
            {
              type: 'Control',
              scope: '#/properties/preferredName',
              options: {
                position: 44,
                properties: {},
                columnSpan: 2,
              },
            },
          ],
          default: {
            type: 'RedwoodLayout',
            elements: [],
          },
          title: 'RedwoodLayout',
          options: {
            rows: 8,
            properties: {},
          },
        },
        title: 'RedwoodLayout',
        options: {
          rows: '30',
          properties: {},
          columns: '8',
        },
      },
      title: 'RedwoodLayout',
      options: {
        rows: 41,
        columns: '8',
      },
    },
    title: 'RedwoodLayout',
    options: {
      rows: 41,
      columns: '4',
    },
  },
  title: 'RedwoodLayout',
  options: {
    rows: 43,
    columns: '4',
  },
} as UiSchema;
