/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * traverses the object tree, flattenning keys
 *
 * @param currentNode current object node
 * @param target flattened object
 * @param flattenedKey new key name for flattened key
 */
const traverseAndFlatten = (currentNode: { [key: string]: any }, target: { [key: string]: any }, flattenedKey?: string): void => {
  for (const key in currentNode) {
    if (Object.prototype.hasOwnProperty.call(currentNode, key)) {
      const newKey = flattenedKey ? `${flattenedKey}-${key}` : key;
      const value = currentNode[key];

      if (typeof value === 'object' && value !== null) {
        traverseAndFlatten(value, target, newKey);
      } else {
        target[newKey] = value;
      }
    }
  }
};

/**
 * flattens a nested object:
 * e.g: object["a"]["b"] => object["a-b"]
 *
 * @param obj nested object to flatten
 * @returns flattened object
 */
export const flatten = (obj: { [key: string]: any }): { [key: string]: any } => {
  const flattenedObject: { [key: string]: any } = {};
  traverseAndFlatten(obj, flattenedObject);
  return flattenedObject;
};
