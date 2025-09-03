/**
 * This schema defines the controls (not layouts, widgets, or anything else) that are available for a form.
 *
 * See the Schema tab here -> https://jsonforms.io/examples/basic
 * More information -> https://json-schema.org/learn/getting-started-step-by-step
 */
export const fieldSchema = {
  type: 'object',
  required: ['firstName', 'lastName', 'title', 'country'],
  if: {
    not: {
      properties: {
        maritalStatus: {
          const: 'married',
        },
      },
    },
  },
  then: {
    required: ['maritalStatusChangeDate'],
  },
  properties: {
    firstName: {
      type: 'string',
      title: 'First Name',
      minLength: 2,
      maxLength: 15,
    },
    middleName: {
      type: 'string',
      title: 'Middle Name',
      minLength: 2,
      maxLength: 15,
    },
    lastName: {
      type: 'string',
      title: 'Last Name',
      minLength: 2,
      maxLength: 15,
    },
    title: {
      type: 'string',
      title: 'Title',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'mr', title: 'Mr.' },
          { const: 'mrs', title: 'Mrs.' },
          { const: 'ms', title: 'Ms.' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    previousLastName: {
      type: 'string',
      title: 'Previous Last Name',
    },
    preferredName: {
      type: 'string',
      title: 'Preferred Name',
    },
    country: {
      type: 'string',
      title: 'Country',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'india', title: 'India' },
          { const: 'usa', title: 'United States of America' },
          { const: 'ca', title: 'Canada' },
          { const: 'br', title: 'Brasil' },
          { const: 'de', title: 'Germany' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    maritalStatus: {
      type: 'string',
      title: 'Marital Status',
      oneOf: [
        {
          const: 'married',
          title: 'Married',
        },
        {
          const: 'unmarried',
          title: 'Unmarried',
        },
        {
          const: 'widow',
          title: 'Widow',
        },
      ],
      options: {
        format: 'radio',
      },
    },
    maritalStatusChangeDate: {
      type: 'string',
      title: 'Marital Status Change Date',
      options: {
        format: 'date',
      },
    },
    startDate: {
      type: 'string',
      title: 'Start Date',
      options: {
        format: 'date',
      },
    },
    ethnicity: {
      type: 'string',
      title: 'Ethnicity',
    },
    gender: {
      type: 'string',
      title: 'Gender',
      oneOf: [
        {
          const: 'male',
          title: 'Male',
        },
        {
          const: 'female',
          title: 'Female',
        },
        {
          const: 'other',
          title: 'Other',
        },
      ],
      options: {
        format: 'radio',
      },
    },
    highestEducationLevel: {
      type: 'string',
      title: 'Highest Education Level',
      description: 'Bachelors, Masters, PHd',
    },
    nationalIdentifiers: {
      type: 'object',
      properties: {
        countryNationalIdentifier: {
          type: 'string',
          title: 'Country National Identifier',
        },
        socialSecurityNumber: {
          type: 'string',
          title: 'Social Security Number',
        },
        expirationDate: {
          type: 'string',
          format: 'date',
          title: 'Expiration Date',
          options: {
            format: 'date',
          },
        },
      },
      allOf: [
        {
          if: {
            properties: { countryNationalIdentifier: { const: 'usa' } },
          },
          then: {
            properties: { socialSecurityNumber: { pattern: '^[0-9]{3}-[0-9]{2}-[0-9]{4}$', description: 'xxx-xx-0000' } },
          },
          else: {
            if: {
              properties: { countryNationalIdentifier: { const: 'ca' } },
            },
            then: {
              properties: { socialSecurityNumber: { pattern: '^[0-9]{3}-[0-9]{3}-[0-9]{3}$', description: 'xxx-xxx-xxx' } },
            },
            else: {
              properties: { socialSecurityNumber: { minLength: 2 } },
            },
          },
        },
      ],
    },
    employmentStartDate: {
      type: 'string',
      format: 'date',
      title: 'Start Date',
      options: {
        format: 'date',
      },
    },
    legalEmployer: {
      type: 'string',
      title: 'Legal Employer',
    },
    businessTitle: {
      type: 'string',
      title: 'Business Title',
    },
    employmentType: {
      type: 'string',
      title: 'Employment Type',
      oneOf: [
        {
          const: 'regular',
          title: 'Regular',
        },
        {
          const: 'contractor',
          title: 'Contractor',
        },
      ],
      options: {
        format: 'radio',
      },
    },
    employeeId: {
      type: 'string',
      title: 'Employee ID',
    },
    agreeEmploymentDetailsStorage: {
      type: 'array',
      oneOf: [
        {
          const: 'agree',
          title: 'I agree my employment details may be stored in the Oracle Global Recruiting database for 24 months.',
        },
      ],
      options: {
        format: 'checkbox',
      },
    },
    homePhoneNumber: {
      type: 'string',
      pattern: '^(\\([0-9]{3}\\))?[0-9]{3}-[0-9]{4}$',
      title: 'Home Phone Number',
    },
    homeEmail: {
      type: 'string',
      format: 'email',
      title: 'Home Email',
      description: 'abc@xyz.com',
    },
    workPhoneNumber: {
      type: 'string',
      title: 'Work Phone Number',
    },
    workEmail: {
      type: 'string',
      format: 'email',
      title: 'Work Email',
      description: 'abc@oracle.com',
    },
    homeAddress: {
      type: 'string',
      title: 'Home Address',
      options: {
        format: 'multi',
      },
    },
    officeAddress: {
      type: 'string',
      title: 'Office Address',
      options: {
        format: 'multi',
      },
    },
    manufacturingFirm: {
      type: 'string',
      title: 'Manufacturing Firm',
    },
    url: {
      type: 'string',
      title: 'URL',
      format: 'uri',
      description: 'http://abcdef.xyz',
    },
    contactFirstName: {
      type: 'string',
      title: 'First Name',
    },
    contactMiddleName: {
      type: 'string',
      title: 'Middle Name',
    },
    contactLastName: {
      type: 'string',
      title: 'Last Name',
    },
    contactTitle: {
      type: 'string',
      title: 'Title',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'mr', title: 'Mr.' },
          { const: 'mrs', title: 'Mrs.' },
          { const: 'ms', title: 'Ms.' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    contactDateOfBirth: {
      type: 'string',
      title: 'Date of Birth',
      options: {
        format: 'date',
      },
    },
    contactNumber: {
      type: 'string',
      title: 'Contact Number',
    },
    contactRelationship: {
      type: 'string',
      title: 'Relationship',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'spouse', title: 'Spouse' },
          { const: 'father', title: 'Father' },
          { const: 'mother', title: 'Mother' },
          { const: 'brother', title: 'Brother' },
          { const: 'sister', title: 'Sister' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    contactStartDateOfRelationship: {
      type: 'string',
      title: 'Start date of this relationship',
      options: {
        format: 'date',
      },
    },
    contactResidingAddress: {
      type: 'string',
      title: 'Residing Address',
      options: {
        format: 'multi',
      },
    },
    isEmergencyContact: {
      type: 'array',
      title: 'Is Emergency Contact',
      oneOf: [
        {
          const: 'yes',
          title: 'This person is an emergency contact',
        },
      ],
      options: {
        format: 'checkbox',
      },
    },
    agreeToDisclose: {
      type: 'array',
      title: 'Agree To Disclose',
      oneOf: [
        {
          const: 'yes',
          title: 'I agree to disclouse my details for the records',
        },
      ],
      options: {
        format: 'checkbox',
      },
    },
    disabilityType: {
      type: 'string',
      title: 'Disability',
      uniqueItems: true,
      items: {
        oneOf: [
          { const: 'locomotor', title: 'Locomotor Disability' },
          { const: 'visual', title: 'Visual Impairment' },
          { const: 'hearing', title: 'Hearing Impairment' },
          { const: 'speech', title: 'Speech and Language Disability' },
          { const: 'intellectual', title: 'Intellectual Disability' },
        ],
      },
      options: {
        format: 'combobox-one',
      },
    },
    avatarTextarea: {
      type: 'string',
      title: 'Avatar Text',
      description: 'Tell us about yourself',
      options: {
        format: 'avatar-textarea',
      },
    },
    stringInput: {
      type: 'string',
      title: 'String Input',
      minLength: 2,
      maxLength: 15,
      options: {
        properties: {
          flex: true,
        },
      },
    },
  },
};
