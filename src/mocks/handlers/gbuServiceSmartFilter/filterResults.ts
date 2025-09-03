import { containsMatcher, dateRangeMatcher, multipleMatcher, numericRangeMatcher, singleMatcher, singleRangeMatcher } from './matchers';
import resultsData from './newResultData.json';
import { sortResults } from './sortResults';
import { jsonPath } from './jsonPath';

/**
 * This mapping is configured to map the variable name posted to the service to a key
 * inside the resultsData.json file. The service may have different variable names then
 * what is actually in the data set (resultData.json) so we need to create that mapping and handle
 * the matching here.
 */
const filterMapping = {
  ageLOV: {
    name: 'age',
    matcher: singleRangeMatcher,
  },
  designationLOV: {
    name: 'occupation.designation',
    matcher: singleMatcher,
  },
  gender: {
    name: 'gender',
    matcher: multipleMatcher,
  },
  statusLOV: {
    name: 'status',
    matcher: singleMatcher,
  },
  salary: {
    name: 'occupation[*].details.salary',
    matcher: numericRangeMatcher,
  },
  dateOfJoining: {
    name: 'dateOfJoining',
    matcher: dateRangeMatcher,
  },
  keyword: {
    name: 'firstName',
    matcher: containsMatcher,
  },
  salaryBigNum: {
    name: 'occupation[*].details.salary',
    matcher: numericRangeMatcher,
  },
  firstName: {
    name: 'firstName',
    matcher: containsMatcher,
  },
};

/**
 * Filter the resultData.json file according to any filters posted to the service.
 *
 * @param filters The filters from the payload posted to the server.
 * @param offset The offset to start from.
 * @param limit The limit for the results.
 * @param sortKeys The keys to use for sorting.
 * @returns A list of results given the current filters and sorting.
 */
export const filterResults = (filters, offset: number, limit: number, sortKeys: string[]): typeof resultsData => {
  const filteredResults = structuredClone(sortResults(resultsData, sortKeys));

  filteredResults.items = filteredResults.items.filter((item) => {
    const itemMatchesAllFilters: boolean[] = [];
    const itemSource = item._source;

    filters.forEach(({ filter: filterName, value: filterValue }) => {
      // if the filter exists in our mapping
      if (filterMapping[filterName]) {
        const filterMappingFilter = filterMapping[filterName];
        // check if the key for the filter exists in resultsData.items[*]._source
        const itemValue = jsonPath(filterMappingFilter.name, itemSource);
        if (itemValue) {
          // pass the filterValue and itemValue off to the matcher, and push the result off to the matched filter array.
          itemMatchesAllFilters.push(filterMappingFilter.matcher(filterValue, itemValue));
        } else {
          itemMatchesAllFilters.push(false);
        }
      }
    });

    return itemMatchesAllFilters.every(Boolean);
  });

  filteredResults.totalResults = filteredResults.items.length;

  let resultsAfterOffset = offset + limit;

  if (resultsAfterOffset > filteredResults.totalResults) {
    resultsAfterOffset = filteredResults.totalResults;
  }

  filteredResults.items = filteredResults.items.slice(offset, resultsAfterOffset);

  return filteredResults;
};
