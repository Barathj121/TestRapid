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
    const filterFieldName = filter.filter.replace('LOV', '');
    returnFilter[filterFieldName] = {
      equals: filter.value,
    };
    return returnFilter;
  };

  /**
   * Single filter that checks if the single item value is equal to the
   * filter value
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const singleFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    const filterFieldName = filter.filter.replace('LOV', '');
    returnFilter[filterFieldName] = {
      equals: filter.value,
    };
    return returnFilter;
  };

  /**
   * Collection filter that checks if the multiple item values are in the collection
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const collectionFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => {
    const returnFilter = {};
    const filterFieldName = filter.filter.replace('LOV', '');
    returnFilter[filterFieldName] = {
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
    const filterFieldName = filter.filter.replace('LOV', '').replace('BigNum', '');
    returnFilter[filterFieldName] = filter.value;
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
   * Simple text filter example checks if the item value contains the
   * filter value
   *
   * @param {FilterChip} filter - Filter object
   * @returns msw/data formatted filter
   */
  const textFilter = (filter: FilterChip): QuerySelectorWhere<AnyObject> => ({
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
    const filterFieldName = filter.filter.replace('LOV', '');
    returnFilter[filterFieldName] = {
      gte: (filter.value as ValueGreaterLessThan).gte,
      lte: (filter.value as ValueGreaterLessThan).lte,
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
    const filterFieldName = filter.filter.replace('LOV', '');

    const value = filter.value.toString().split('-');
    const greaterThanEquals = value[0] ? { gte: ~~value[0] } : null;
    const lessThanEquals = value[1] ? { lte: ~~value[1] } : null;

    returnFilter[filterFieldName] = {
      ...greaterThanEquals,
      ...lessThanEquals,
    };

    return returnFilter;
  };

  MOCK_FILTER_METADATA.set('keyword', keywordFilter);
  MOCK_FILTER_METADATA.set('statusLOV', genericFilter);
  MOCK_FILTER_METADATA.set('designationLOV', singleFilter);
  MOCK_FILTER_METADATA.set('gender', collectionFilter);
  MOCK_FILTER_METADATA.set('designation', singleFilter);
  MOCK_FILTER_METADATA.set('salary', rangeFilter);
  MOCK_FILTER_METADATA.set('salaryBigNum', rangeFilter);
  MOCK_FILTER_METADATA.set('dateOfJoining', dateRangeFilter);
  MOCK_FILTER_METADATA.set('ageLOV', numberRangeFilter);
  MOCK_FILTER_METADATA.set('firstName', textFilter);
})();

export const mockResponseBody = {
  totalResults: 271,
  count: 25,
  hasMore: true,
  limit: 25,
  offset: 0,
  took: 9,
  max_score: 0.0,
  timed_out: false,
  _shards: {
    total: 1,
    successful: 1,
    skipped: 0,
    failed: 0,
  },
};
