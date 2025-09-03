import type { Primitive } from '@gbu/rapid-models';

/**
 * Allows for selecting a value from an object via JSON path.
 *
 * @param path The path to the value in the object.
 * @param object The object to search over.
 * @returns The value for the path in the object.
 */
export const jsonPath = (path: string, object): Primitive | Primitive[] | null => {
  const paths = path.split('.').map((path) => path.replace('[*]', ''));
  let value = object;

  for (const pathKey of paths) {
    if (Array.isArray(value)) {
      value = value.map((nestedValue) => {
        if (Array.isArray(nestedValue[pathKey])) {
          return nestedValue[pathKey][0];
        }
        return nestedValue[pathKey];
      });
    } else if (value[pathKey]) {
      value = value[pathKey];
    } else {
      return null;
    }
  }

  return value;
};
