import type { SmartSearchSuggestionFilter } from '@gbu/rapid-models';
import type { AnyObject, Entity } from '@mswjs/data/lib/glossary';
import type { BulkQueryBaseOptions, QuerySelectorWhere } from '@mswjs/data/lib/query/queryTypes';
import { MOCK_FILTER_METADATA } from './searchFilterHandler.const';
import {
  RECOMMENDED_FILTERS,
  RECOMMENDED_FILTERS_WITH_SALARY,
  RECOMMENDED_FILTERS_WITH_SALARY_BIG_NUM,
  RESULT_DB,
  SUGGESTION_ITEMS,
} from './searchFilterHandler.db';
import type { SortCriterion } from 'ojs/ojdataprovider';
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
export const persistRecentSearch = (filters?: FilterChip[]): void => {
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
 * It uses msw/data to query the dataset.
 * supports age and salary predefined sort types like the GBU service or a custom table sort type that is not supported
 * by the GBU service but the Table component requires it see: ALPS-6338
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
  /**
   * Sort direction type
   */
  type directionType = 'asc' | 'desc';
  const ASCENDING_VALUE = 'ascending';
  let filter = {},
    order,
    direction: directionType = 'asc';

  if (sort?.length !== 0) {
    let sortType = 'firstName';
    const sortValue = sort?.[0];
    const GbuServiceNamedSortType = 'string' === typeof sortValue; // format used by the GBU services

    if (GbuServiceNamedSortType) {
      sortType = resolveGbuServiceSortType(sortValue);
    } else {
      sortType = (sortValue?.attribute as string) || '';
      direction = ASCENDING_VALUE === sortValue?.direction ? 'asc' : 'desc';
    }

    order = {
      orderBy: {
        _source: {},
      },
    } as BulkQueryBaseOptions<AnyObject>;
    order.orderBy._source[sortType] = direction;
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
 *  Resolves the sort parameter by the predefined sort named value - like the GBU service
 *
 * @param {string} sortValue - named sort value
 * @returns sort type
 */
function resolveGbuServiceSortType(sortValue: string): string {
  switch (sortValue) {
    case 'ageSort':
      return 'age';
    case 'salarySort':
      return 'salary';
  }
  return 'firstName';
}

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
  if (query.length === 0) {
    return [];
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
  const hasSalaryBigNum = filters.find(({ filter }) => filter === 'salaryBigNum');
  const hasSalary = filters.find(({ filter }) => filter === 'salary');

  if (hasSalaryBigNum) {
    return RECOMMENDED_FILTERS_WITH_SALARY_BIG_NUM.filter((item) => !filters.find(({ filter }) => filter === item.filter));
  }

  if (hasSalary) {
    console.log('with salary!');
    return RECOMMENDED_FILTERS_WITH_SALARY.filter((item) => !filters.find(({ filter }) => filter === item.filter));
  }

  return RECOMMENDED_FILTERS.filter((item) => !filters.find(({ filter }) => filter === item.filter));
};

/**
 * Recommended filters service, returns the recommended filters.
 * If a recommended filter is applied it will filter it out.
 *
 * @param {FilterChip[]} appliedFilter - Applied filters
 * @returns The recommended filters
 */
export const recommendedFiltersService = (appliedFilter: FilterChip[]): FilterChip[] => {
  let filterResult = RECOMMENDED_FILTERS;

  if (appliedFilter.length !== 0) {
    filterResult = filterRecommendedFilters(appliedFilter);
  }

  filterResult.forEach((filter, index) => {
    const filterCombination = [...appliedFilter];
    filterCombination.push(filter);
    filterResult[index].count = searchFilterService(filterCombination)[1];
  });
  return filterResult;
};

/**
 * Select single filter meta service, returns the list of filter values.
 *
 * @param {FilterChip[]} appliedFilter - Applied filters
 * @returns The list of select single filter values
 */
export const sampleFilterMetaService = (appliedFilter: FilterChip[]): never => {
  const filterResult = {
    data: [
      {
        value: 'active',
        label: 'Active',
        count: 26,
      },
      {
        value: 'terminated',
        label: 'Terminated',
        count: 9,
      },
      {
        value: 'on-leave',
        label: 'On Leave',
        count: 8,
      },
    ],
  };

  if (appliedFilter.length !== 0) {
    const filtered = {
      ...filterResult,
      data: filterResult.data.filter((filter) => filter.label.toLowerCase().includes(appliedFilter[0].value as never as string)),
    };
    return filtered as never;
  }
  return filterResult as never;
};

/**
 * Intelligent search service, returns a list of filters to apply
 *
 * @param question user input text
 * @param suggestionsFilters list of currently suggested filters
 * @param _appliedFilters list of currently applied filters
 * @returns list of filters to apply
 */
export const intelligentSearchService = (question: string, suggestionsFilters: FilterChip[], _appliedFilters: FilterChip[]): FilterChip[] => {
  const filters: FilterChip[] = [];

  let hasDesignation = question.match(/vice president|president|ceo/gi);
  let hasStatus = question.match(/active|terminated|on leave/gi);

  for (const suggestion of suggestionsFilters) {
    const { filter } = suggestion;
    if (hasDesignation && filter === 'designationLOV') {
      filters.push(suggestion);
      hasDesignation = null;
    }
    if (hasStatus && filter === 'statusLOV') {
      filters.push(suggestion);
      hasStatus = null;
    }
  }

  return filters;
};
