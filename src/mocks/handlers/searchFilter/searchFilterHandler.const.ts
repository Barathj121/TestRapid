import type { ValueGreaterLessThan } from '@gbu/rapid-models';
import type { AnyObject } from '@mswjs/data/lib/glossary';
import type { QuerySelectorWhere } from '@mswjs/data/lib/query/queryTypes';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';

export const MOCK_FILTER_METADATA = new Map<string, (filter: FilterChip) => QuerySelectorWhere<AnyObject>>();

(function initializeFilterMetadata() {
  /**
   * Generic filter that checks if the item value is equal to the
   * filter value
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const genericFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    returnFilter[filter.filter] = {
      equals: filter.value,
    };
    return returnFilter;
  };

  /**
   * Collection filter that checks if the item value is in the collection to the
   * filter value
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const collectionFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    returnFilter[filter.filter] = {
      in: filter.value,
    };
    return returnFilter;
  };

  /**
   * Range filter that checks if the item value is inside a given range
   * filter value specified by gte/lte
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const rangeFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    returnFilter[filter.filter] = filter.value;
    return returnFilter;
  };

  /**
   * Simple keyword filter example checks if the item value contains the
   * filter value
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const keywordFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => ({
    firstName: {
      contains: filter.value,
    },
  });

  /**
   * Date range filter that checks if the date is inside the date range
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const dateRangeFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    returnFilter[filter.filter] = {
      gte: new Date((filter.value as ValueGreaterLessThan).gte),
      lte: new Date((filter.value as ValueGreaterLessThan).lte),
    };
    return returnFilter;
  };

  /**
   * Number range filter that checks if the number is inside the date range
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const numberRangeFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    const value = filter.value.toString().split('-');
    const greaterThanEquals = value[0] ? { gte: ~~value[0] } : null;
    const lessThanEquals = value[1] ? { lte: ~~value[1] } : null;

    returnFilter[filter.filter] = {
      ...greaterThanEquals,
      ...lessThanEquals,
    };

    return returnFilter;
  };

  MOCK_FILTER_METADATA.set('keyword', keywordFilter);
  MOCK_FILTER_METADATA.set('status', genericFilter);
  MOCK_FILTER_METADATA.set('designation', collectionFilter);
  MOCK_FILTER_METADATA.set('salary', rangeFilter);
  MOCK_FILTER_METADATA.set('dateOfJoiningRange', dateRangeFilter);
  MOCK_FILTER_METADATA.set('age', numberRangeFilter);
})();

export const mockResponseBody = {
  totalResults: 15234,
  count: 40,
  hasMore: true,
  limit: 40,
  offset: 0,
  took: 10,
  max_score: 1.0,
  timed_out: false,
  _shards: {
    total: 1,
    successful: 1,
    skipped: 0,
    failed: 0,
  },
};
