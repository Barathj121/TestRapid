import type { SmartSearchSuggestionFilter } from '@gbu/rapid-models';
import type { AnyObject, Entity } from '@mswjs/data/lib/glossary';
import type { BulkQueryBaseOptions, QuerySelectorWhere } from '@mswjs/data/lib/query/queryTypes';
import { MOCK_FILTER_METADATA } from './searchFilterHandler.const';
import { RECOMMENDED_FILTERS, RESULT_DB, SUGGESTION_ITEMS } from './searchFilterHandler.db';
import type { AttributeFilterDef, CompoundFilterDef, SortCriterion } from 'ojs/ojdataprovider';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';

let RECENT_SEARCH_ITEMS: SmartSearchSuggestionFilter[] = [];

/**
 * Converts filter metadata to a msw/data compatible where query filter
 *
 * @param {FilterChip} filters - smart filter applied filters
 * @returns formatted filters for msw/data queries
 */
function smartFilterToQuery(filters: readonly FilterChip[]): AnyObject {
  let returnFilter = {
    _source: {},
  };

  filters.forEach((filter) => {
    const filterFunction = MOCK_FILTER_METADATA.get(filter.filter);
    returnFilter = {
      _source: {
        ...returnFilter._source,
        ...filterFunction?.(filter),
      },
    };
  });
  return returnFilter;
}

/**
 * This method is the business logic of the search filter functionality
 * It uses msw/data to query the dataset
 *
 * @param {FilterChip[]} filters - applied filters
 */
const persistRecentSearch = (filters?: FilterChip[]): void => {
  if (filters?.length === 0) return;

  const recentSearchItem = {
    id: `USER-ID|rapidsmartsearch|${(Math.random() + 1).toString(36).substring(7)}`,
    modifiedDate: new Date().toISOString(),
    smartSearchData: filters,
    smartSearchDesc: filters?.reduce((v1, v2) => `${v1} ${v2.value}`, ''),
  } as SmartSearchSuggestionFilter;
  RECENT_SEARCH_ITEMS = [recentSearchItem, ...RECENT_SEARCH_ITEMS].slice(0, 7);
};

/**
 * This method is the business logic of the search filter functionality
 * It uses msw/data to query the dataset
 *
 * @param {FilterChip[]} filters - applied filters
 * @param {SortCriterion<AnyObject>[]} sort - Sort criteria
 * @param {number} skip - skip items or offset / start at index
 * @param {number} take - take the following N items - or limit
 * @returns The search filter result items - filtered / sorted and limited
 */
export const searchFilterService = (
  filters?: FilterChip[],
  sort?: SortCriterion<AnyObject>[] | string, // we don't know the type passed
  skip?: number,
  take?: number
): [Entity<AnyObject, 'items'>[], number] => {
  let filter = {},
    order;

  persistRecentSearch(filters);

  if (sort?.length !== 0) {
    let sortType = 'firstName';
    const sortValue = sort?.[0];
    switch (sortValue) {
      case 'ageSort':
        sortType = 'age';
        break;
      case 'salarySort':
        sortType = 'salary';
        break;
    }
    order = {
      orderBy: {
        _source: {},
      },
    } as BulkQueryBaseOptions<AnyObject>;
    order.orderBy._source[sortType] = 'asc';
  }

  if (filters && filters.length !== 0) {
    filter = {
      where: smartFilterToQuery(filters),
    } as QuerySelectorWhere<AnyObject>;
  }

  const query = {
    ...filter,
    ...order,
    skip,
    take,
  };

  const filteredResults = RESULT_DB.items.findMany(query);
  const totalItemCount = RESULT_DB.items.findMany({
    ...filter,
  });

  return [filteredResults, totalItemCount.length];
};

/**
 * Suggestion autocomplete service - returns suggestion for the given query string
 * If a empty string is sent it will deliver all results
 *
 * @param {string} query - query used for autocomplete / suggestion filtering
 * @param {number} skip - skip items or offset / start at index
 * @param {number} take - take the following N items - or limit
 * @returns The suggestions for the query
 */
export const suggestionAutocompleteService = (query: string, skip?: number, take = 5): AnyObject => {
  const staticSuggestions = SUGGESTION_ITEMS.filter((item) => item.firstName.includes(query) || item.lastName.includes(query) || query === '').slice(
    skip,
    take
  );

  /**
   * If no query string is specified return only static suggestions searches
   */
  if ('' === query) {
    return staticSuggestions;
  }

  const filteredItems = RESULT_DB.items
    .getAll()
    .filter(
      (item) =>
        item._source.firstName?.toLocaleLowerCase().includes(query.toLocaleLowerCase()) ||
        item._source.lastName?.toLocaleLowerCase().includes(query.toLocaleLowerCase())
    )
    .slice(skip, take);
  const resultItems = filteredItems.map((filteredItem) => filteredItem._source).slice(skip, take);

  return [...staticSuggestions, ...resultItems];
};

/**
 * Suggestion recent search service - returns recent searches for the given query string
 * If a empty string is sent it will deliver all results
 *
 * @param {string} query - query used for autocomplete / suggestion filtering
 * @param {number} skip - skip items or offset / start at index
 * @param {number} take - take the following N items - or limit
 * @returns The suggestions for the query
 */
export const recentSuggestionsService = (query: string, skip?: number, take = 5): AnyObject => {
  /**
   * If no query string is specified return recent searches
   */
  if ('' === query) {
    return RECENT_SEARCH_ITEMS;
  }

  const recentSearchItems = RECENT_SEARCH_ITEMS.filter((item) => item.smartSearchDesc.includes(query)).slice(skip, take);
  return [...recentSearchItems];
};

/**
 * utility to filter the filters based on selected versus the static list
 *
 * @param {FilterChip[]} filters - selected filters
 * @returns filtered filters (yo dawg, I heard you like filters...)
 */
const filterRecommendedFilters = (filters: FilterChip[]): FilterChip[] => {
  return RECOMMENDED_FILTERS.filter((item) => !filters.find(({ filter }) => filter === item.filter));
};

/**
 * Recommended filters service, returns the recommended filters.
 * If a recommended filter is applied it will filter it out.
 *
 * @param {CompoundFilterDef} filter - Applied filters
 * @returns The recommended filters
 */
export const recommendedFiltersService = (filter: CompoundFilterDef<AnyObject>): typeof RECOMMENDED_FILTERS => {
  let filterResult = RECOMMENDED_FILTERS;

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (filter.criteria && filter.criteria?.length !== 0) {
    const criteriaFilters = (filter.criteria[0] as AttributeFilterDef<AnyObject>).value.filters as FilterChip[];
    filterResult = filterRecommendedFilters(criteriaFilters);
  }

  return filterResult;
};
