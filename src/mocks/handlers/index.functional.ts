import { rest } from 'msw';
import {
  searchFilter,
  suggestionAutocomplete,
  recommendedFilters,
  filterAggregates,
  persistRecentSearches,
  recentSearches,
  getSampleFilterMeta,
  intelligentSearch,
} from './gbuServiceSmartFilter/searchFilterHandler.endpoint';
/**
 * Override handles will override real handlers if functional tests are active
 */
export const FUNCTIONAL_TEST_OVERRIDES = [
  /**
   * Search and Filter
   */
  rest.post('/api/20220301/recentsearches/rapidsmartsearch/autocomplete', recentSearches),
  rest.post('/api/20220301/search/companydatabase/rapidsmartsearch/autocomplete', suggestionAutocomplete),
  rest.post('/api/20220301/search/companydatabase/rapidsmartsearch/filters', recommendedFilters),
  rest.post('/api/20220301/search/companydatabase/rapidsmartsearch/search', searchFilter),
  rest.post('/api/20220301/search/companydatabase/rapidsmartsearch/aggregate', filterAggregates),
  rest.post('/api/20220301/search/companydatabase/rapidsmartsearch/intelligent-search', intelligentSearch),
  rest.post('/api/20220301/recentsearches/rapidsmartsearch', persistRecentSearches),
  rest.post('/api/20220301/search/sample-filter-meta', getSampleFilterMeta),
];
