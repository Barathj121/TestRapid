/**
 * Given the filter range value and the item value in the resultData.json file,
 * return true/false if the item falls within the range.
 *
 * @param filterRange A range (in the format "N - N" where N is a numeric value)
 * @param itemValue The numeric value for the item in resultData.json
 * @returns Whether or not the value falls in the range.
 */
export const singleRangeMatcher = (filterRange: string, itemValue: number): boolean => {
  const range = filterRange.split(' - ');

  if (range.length === 1) {
    return itemValue >= parseInt(range[0], 10);
  }

  return itemValue >= parseInt(range[0], 10) && itemValue <= parseInt(range[1], 10);
};

/**
 * Given the filter value and the item value in the resultData.json file,
 * return true/false if the filter and item value are strictly equal (including case for strings).
 *
 * @param filterValue The value from the filter.
 * @param itemValue The value from the resultData.json file.
 * @returns Whether or not the two  values are strictly equal.
 */
export const singleMatcher = (filterValue: string | number, itemValue: string | number): boolean => {
  return filterValue === itemValue;
};

/**
 * Given the filter value and the item value in the resultData.json file,
 * return true/false if the filter value is contained inside the item value.
 *
 * @param filterValue The string value from the filter.
 * @param itemValue The item's value from the resultData.json file.
 * @returns Whether or not the filter value is contained in the item's value.
 */
export const containsMatcher = (filterValue: string, itemValue: string): boolean => {
  return itemValue.toLowerCase().includes(filterValue.toLowerCase());
};

/**
 * Given the filter value and the item value in the resultData.json file,
 * return true/false if the item's value from the resultData.json file is in the array of values for the filter.
 *
 * @param filterValue The array of possible string values for the filter.
 * @param itemValue The item value from the resultData.json file
 * @returns Whether or not the item value is included in the array of possible values for the filter.
 */
export const multipleMatcher = (filterValue: string[], itemValue: string): boolean => {
  return filterValue.includes(itemValue);
};

/**
 * Given the filter value and the item value in the resultData.json file,
 * return true/false if the item value is both >= and <= the filter values.
 *
 * @param filterValue The filter object.
 * @param filterValue.gte The greater than or equal value.
 * @param filterValue.lte The less than or equal value.
 * @param itemValue The item value from the resultData.json
 * @returns Whether or not the item value from the resultData.json is between the filter value.
 */
export const numericRangeMatcher = (filterValue: { gte: number; lte: number } | { gt: number } | { lt: number }, itemValue: number): boolean => {
  if ('gt' in filterValue) {
    return itemValue > filterValue.gt;
  } else if ('lt' in filterValue) {
    return itemValue < filterValue.lt;
  }
  return itemValue >= filterValue.gte && itemValue <= filterValue.lte;
};

/**
 * Given the filter value and the item value in the resultData.json file,
 * return true/false if the item value's timestamp is >= and <= the filter's timestamps.
 *
 * @param filterValue The object for the filter value.
 * @param filterValue.gte The top end of the filter date value.
 * @param filterValue.lte The bottom end of the filter date value.
 * @param itemValue The item value to compare.
 * @returns Whether or not the timestamp for the item falls between the timestamps for the defined filter.
 */
export const dateRangeMatcher = (filterValue: { gte: string; lte: string }, itemValue: number): boolean => {
  const itemTimestamp = new Date(itemValue).getTime();

  return itemTimestamp >= new Date(filterValue.gte).getTime() && itemTimestamp <= new Date(filterValue.lte).getTime();
};
