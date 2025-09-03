import type resultsData from './newResultData.json';

/**
 * Sort the resultData.json file for multiple key values.
 *
 * @param results The resultData.json
 * @param sortKeys The keys in the data to sort the results by.
 * @returns The sorted resultData.json
 */
export const sortResults = (results: typeof resultsData, sortKeys: string[]): typeof resultsData => {
  if (!sortKeys.length) {
    return results;
  }

  const sortedResults = structuredClone(results);

  sortedResults.items = sortedResults.items.sort((firstItem, secondItem) => {
    const firstItemSource = firstItem._source;
    const secondItemSource = secondItem._source;

    for (const key of sortKeys) {
      if (firstItemSource[key] > secondItemSource[key]) {
        return 1;
      }
      if (firstItemSource[key] < secondItemSource[key]) {
        return -1;
      }
    }

    return 0;
  });

  return sortedResults;
};
