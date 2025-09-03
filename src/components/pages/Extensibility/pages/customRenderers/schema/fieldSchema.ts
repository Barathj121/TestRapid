import { fieldSchema } from '../../../schema/fieldSchema';

/**
 * This schema defines the controls (not layouts, widgets, or anything else) that are available for a form.
 *
 * See the Schema tab here -> https://jsonforms.io/examples/basic
 * More information -> https://json-schema.org/learn/getting-started-step-by-step
 */
export const customFieldSchema = Object.assign({}, fieldSchema, {
  properties: {
    ...fieldSchema.properties,
    customField: {
      type: 'string',
      title: 'Custom Field Demo',
      options: {
        format: 'heading',
      },
    },
  },
});
