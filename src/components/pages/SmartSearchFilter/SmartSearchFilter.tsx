import type {
  AggregateFetchCallback,
  AggregationParameters,
  FetchCallback,
  FetchDataObject,
  GbuSearchFilterCollectionResponse,
  Suggestion,
} from '@gbu/rapid-models';
import { GbuSmartFilterSearch } from '@gbu/rapid-pages';
import {
  useAbortController,
  useConfiguration,
  useGBUServiceProvider,
  useMutableArrayDataProvider,
  usePage,
  usePageHeader,
  useSmartSearchContext,
  WithSmartSearchContext,
  useEmptyState,
} from '@gbu/rapid-providers';
import type { AttributeExprFilter, AttributeFilter, FetchListParameters, SortCriterion } from 'ojs/ojdataprovider';
import type { FunctionalComponent } from 'preact';
import { useCallback, useState } from 'preact/hooks';
import { useSearchParams } from 'react-router-dom';
import { configurationDefaults } from '../../../constants/configuration';
import {
  RESULT_DATA_OPTIONS,
  SEARCH_FILTER_DISPLAY_OPTIONS,
  SEARCH_FILTER_PRIMARY_ACTION,
  SELECT_VIEW_CONTEXT_ITEMS,
  SMART_FILTER_TRANSLATIONS,
} from './assets/SmartSearchFilter.config';
import { FILTER_METADATA, SUGGESTION_DATA_PROVIDER_CONFIGURATION } from './assets/SmartSearchFilter.const';
import './assets/SmartSearchFilter.css';
import type { CompanyEmployee } from './assets/SmartSearchFilter.typeDef';
import { ListView } from './SmartSearchFilterList';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';
import { TableContainer } from './SmartSearchFilterTableContainer';
import { GbuCMessageBanner } from '@gbu/rapid-components';
import ArrayListDataProvider from 'ojs/ojarraydataprovider';

/**
 * Example Smart Search Filter Page
 * that uses the GBU Service to fetch the data from it.
 *
 *  @returns JSX for the search filter component.
 */
export const SmartSearchFilter: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Search/Filter',
    showHeader: false,
  });
  usePage({
    id: 'smart-search-filter',
    layout: 'edgeToEdge',
  });

  const { showEmptyState } = useEmptyState();

  const [currentView, setCurrentView] = useState<'table' | 'list' | null>('list');
  /**
   * URL query parameters needed in order for the URL search parameter exposure to work so that we can refresh the page
   * and that the filters are persisted as well to be able to navigate the browser history.
   */
  const [queryParams, setQueryParams] = useSearchParams({});

  /**
   * The endpoints URL are specified in a application wide configuration file see:
   * https://gbuconfluence.us.oracle.com/display/CDSTS/Configuration+-+RAPID
   * and configuration.ts
   */
  const {
    SEARCH_FILTER_SERVICE_SEARCH,
    SEARCH_FILTER_SERVICE_RECENTSEARCHES,
    SEARCH_FILTER_TENANT_ID,
    SEARCH_FILTER_USER_ID,
    SEARCH_FILTER_USER_ROLE,
    SEARCH_FILTER_CUSTOMER_ID,
    host,
  } = useConfiguration(configurationDefaults);

  /**
   * The gbu service provider hook helps us to communicate with the gbu search filter service
   * by providing actions to communicate to the service.
   */
  const gbuSearchService = useGBUServiceProvider();

  /**
   * Smart search context that provides access across the page to the appliedFilters, appliedSort,
   * total result count and the dataprovider
   */
  const { setTotalResults } = useSmartSearchContext({
    queryParams,
  });

  /**
   * The abort controller is used in cases when we navigate away from the component and want to terminate
   * all remaining fetch calls to prevent asynchrone callbacks that could try to access the DOM or already destroyed or shared resources
   * and cause side effects
   */
  const componentAbortController = useAbortController();

  /**
   * Fetches the result data
   *
   * Performs a search based on the smart filter chips collected by components.
   * This callback is usually triggered by the collection component initial fetch and lazy loading mechanism,
   * but can also be triggered by an applied filter, selected suggestion, sort change or recent search selection.
   *
   * @param {number} fromOffset - row offset / index from which the fetch will start
   * @param {number} toSize - size that will be fetched from the offset on - for example the next 20 elements
   * @param {FetchListParameters} parameters - Filter parameters
   * @param {SortCriterion[]} sortCriteria - Sort criteria for fetching
   * @returns {Promise} - fetch data / more data callback function
   */
  const fetchResultCallback: FetchCallback<CompanyEmployee> = useCallback(
    async (
      fromOffset: number,
      toSize: number,
      parameters: FetchListParameters<CompanyEmployee> | undefined,
      sortCriteria: SortCriterion<CompanyEmployee>[] | undefined
    ): Promise<FetchDataObject<CompanyEmployee>> => {
      let items: CompanyEmployee[] = [],
        totalResults = 0;

      /**
       * This following line could be replaced with a fetch function when implementing a custom search server (that is not the GBU Smart Search Service).
       * The provided example uses a RAPID helper that fetches the data from the
       * GBU Smart Search Filter Service and should not be used for custom services.
       *
       * A custom server could be using fetch, like in the following example:
       *
       * const appliedFilters = parameters?.filterCriterion;
       * const body = generateBody(appliedFilters, sortCriteria);
       * body.signal = componentAbortController;  // see: https://developer.mozilla.org/en-US/docs/Web/API/componentAbortController#aborting_a_fetch_operation_using_an_explicit_componentAbortController
       * const responseData = await fetch(`${CUSTOM_SERVER_URL}?limit=${toSize}&offset=${offsetFrom}`, body);
       * const data = await responseData.json();
       * return {
       *    data: transformData(data),
       *    totalCount: data.totalResults,
       * };
       *
       * For a full example visit: https://cloudlab.us.oracle.com/gbu-ui-architecture/gbu-rapid/-/blob/master/packages/rapid-app/src/components/pages/SearchFilterServiceMock/assets/FetchResults.ts
       */
      try {
        /**
         * If a DataFilter is used initially remove the cast. By default if mutable the smart filter dataprovider
         * will convert an array / value filter automatically to a DataFilter.AttributeFilter using a FilterFactory
         */
        const filter = parameters?.filterCriterion as AttributeFilter<CompanyEmployee>;
        // for a custom search filter service use fetch(). fetchFilterSearch / filterSearch is intended to be used only with the GBU search filter service
        const data = await gbuSearchService.filterSearch<CompanyEmployee>({
          endpoint: new URL(`${host}${SEARCH_FILTER_SERVICE_SEARCH}/search?offset=${fromOffset}&limit=${toSize}`),
          appliedFilters: filter.value ?? filter,
          sortCriteria,
          tenantId: SEARCH_FILTER_TENANT_ID,
          userRole: SEARCH_FILTER_USER_ROLE,
          customerId: SEARCH_FILTER_CUSTOMER_ID,
          signal: componentAbortController,
        });

        // Transform the fetched payload before passing it to the dataprovider / collection component
        items = data.items
          ? data.items.map<CompanyEmployee>((item) => ({
              id: item['_id'],
              ...item['_source'],
            }))
          : [];

        totalResults = data.totalResults;
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
      }

      setTotalResults?.(totalResults);

      return {
        data: items,
        totalCount: totalResults,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      gbuSearchService,
      host,
      SEARCH_FILTER_SERVICE_SEARCH,
      SEARCH_FILTER_TENANT_ID,
      SEARCH_FILTER_USER_ROLE,
      SEARCH_FILTER_CUSTOMER_ID,
      componentAbortController,
    ]
  );

  /**
   * Fetches the recommended filter data
   *
   * Fetches the data for the recommended filters below the search input.
   * This method is triggered when the component is initialized to display the initial filters or when we apply a filter
   * to get the remaining filters from the service that can still be applied.
   *
   * The current example persists the selected filters as recent search whenever the filters change.
   *
   * @param {number} _fromOffset - row offset / index from which the fetch will start
   * @param {number} _toSize - size that will be fetched from the offset on - for example the next 20 elements
   * @param {FetchListParameters} parameters - Filter parameters
   * @param {SortCriterion[]} sortCriteria - Sort criteria for fetching
   * @returns {Promise} - fetch data / more data callback function
   */
  const fetchRecommendedFilters: FetchCallback<FilterChip> = useCallback(
    async (
      _fromOffset: number,
      _toSize: number,
      parameters: FetchListParameters<FilterChip>,
      sortCriteria: SortCriterion<FilterChip>[] | undefined
    ): Promise<FetchDataObject<FilterChip>> => {
      let items: FilterChip[] = [],
        totalResults = 0;

      // for a custom search filter service use fetch(). fetchSuggestionRecommendations is intended to be used with the GBU search filter service
      try {
        const data = await gbuSearchService.suggestionRecommendations<FilterChip>({
          endpoint: new URL(`${host}${SEARCH_FILTER_SERVICE_SEARCH}/filters`),
          appliedFilters: parameters.filterCriterion,
          sortCriteria,
          tenantId: SEARCH_FILTER_TENANT_ID,
          userRole: SEARCH_FILTER_USER_ROLE,
          customerId: SEARCH_FILTER_CUSTOMER_ID,
          signal: componentAbortController,
        });
        items = data.items || [];
        totalResults = data.totalResults;
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
      }

      const isTextFilter = parameters.filterCriterion && 'text' in parameters.filterCriterion;
      if (!isTextFilter) {
        try {
          await gbuSearchService.persistRecentSearch(
            new URL(`${host}${SEARCH_FILTER_SERVICE_RECENTSEARCHES}`),
            parameters.filterCriterion,
            SEARCH_FILTER_TENANT_ID,
            SEARCH_FILTER_USER_ID,
            SEARCH_FILTER_USER_ROLE
          );
        } catch (error) {
          showEmptyState();
          console.warn(error instanceof Error ? error.message : error);
        }
      }
      return {
        data: items,
        totalCount: totalResults,
      };
    },
    [
      gbuSearchService,
      host,
      SEARCH_FILTER_SERVICE_SEARCH,
      SEARCH_FILTER_TENANT_ID,
      componentAbortController,
      SEARCH_FILTER_SERVICE_RECENTSEARCHES,
      SEARCH_FILTER_USER_ROLE,
      SEARCH_FILTER_USER_ID,
      SEARCH_FILTER_CUSTOMER_ID,
      showEmptyState,
    ]
  );

  /**
   * Fetches the suggestion filter data
   *
   * Federated callback which combines results from two dependent suggestions sources building
   * a single results set of suggestions.  This example has two sources of suggestions: suggestion filters,
   * autocomplete and recent searches as the third source of suggestions.
   *
   * @param {number} _fromOffset - row offset / index from which the fetch will start
   * @param {number} _toSize - size that will be fetched from the offset on - for example the next 20 elements
   * @param {FetchListParameters} parameters - Filter parameters
   * @returns {Promise} - fetch data / more data callback function
   */
  const fetchSuggestionFilters: FetchCallback<Suggestion> = useCallback(
    async (_fromOffset: number, _toSize: number, parameters: FetchListParameters<Suggestion>): Promise<FetchDataObject<Suggestion>> => {
      let combinedSuggestion = new Array<Suggestion>();
      try {
        // for a custom search filter service use fetch(). suggestionRecommendations is intended to be used with the GBU search filter service
        const autocompleteData = await gbuSearchService.suggestionRecommendations<Suggestion, GbuSearchFilterCollectionResponse<Suggestion>>({
          endpoint: new URL(`${host}${SEARCH_FILTER_SERVICE_SEARCH}/autocomplete?offset=0`),
          appliedFilters: parameters.filterCriterion,
          tenantId: SEARCH_FILTER_TENANT_ID,
          userId: SEARCH_FILTER_USER_ID,
          userRole: SEARCH_FILTER_USER_ROLE,
          customerId: SEARCH_FILTER_CUSTOMER_ID,
          signal: componentAbortController,
        });
        if (autocompleteData.items) {
          combinedSuggestion = [...combinedSuggestion, ...autocompleteData.items];
        }
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
      }

      try {
        const recentData = await gbuSearchService.suggestionRecommendations<Suggestion, GbuSearchFilterCollectionResponse<Suggestion>>({
          endpoint: new URL(`${host}${SEARCH_FILTER_SERVICE_RECENTSEARCHES}/autocomplete?offset=0`),
          appliedFilters: parameters.filterCriterion,
          tenantId: SEARCH_FILTER_TENANT_ID,
          userRole: SEARCH_FILTER_USER_ROLE,
          userId: SEARCH_FILTER_USER_ID,
          customerId: SEARCH_FILTER_CUSTOMER_ID,
          signal: componentAbortController,
        });
        if (recentData.items) {
          combinedSuggestion = [...combinedSuggestion, ...recentData.items];
        }
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
      }

      return {
        data: combinedSuggestion,
        totalCount: combinedSuggestion.length,
      };
    },
    [
      gbuSearchService,
      host,
      SEARCH_FILTER_SERVICE_SEARCH,
      SEARCH_FILTER_TENANT_ID,
      SEARCH_FILTER_USER_ID,
      SEARCH_FILTER_USER_ROLE,
      SEARCH_FILTER_CUSTOMER_ID,
      componentAbortController,
      SEARCH_FILTER_SERVICE_RECENTSEARCHES,
      showEmptyState,
    ]
  );

  /**
   * Fetches the recommended filter data
   *
   * Fetches the data for the recommended filters below the search input.
   * This method is triggered when the component is initialized to display the initial filters or when we apply a filter
   * to get the remaining filters from the service that can still be applied.
   *
   * The current example persists the selected filters as recent search whenever the filters change.
   *
   * @param {number} _fromOffset - row offset / index from which the fetch will start
   * @param {number} _toSize - size that will be fetched from the offset on - for example the next 20 elements
   * @param {FetchListParameters} parameters - Filter parameters
   * @param {SortCriterion[]} sortCriteria - Sort criteria for fetching
   * @returns {Promise} - fetch data / more data callback function
   */
  const fetchDynamicSmartFilterAggregates: AggregateFetchCallback<FilterChip> = useCallback(
    async (
      _fromOffset: number,
      _toSize: number,
      parameters: AggregationParameters<FilterChip>,
      sortCriteria: SortCriterion<FilterChip>[] | undefined
    ): Promise<FetchDataObject<FilterChip>> => {
      const filters = parameters.filterCriterion as AttributeExprFilter<FilterChip>;
      let items: FilterChip[] = [],
        totalResults = 0;

      try {
        // for a custom search filter service use fetch(). fetchAggregateFilters is intended to be used with the GBU search filter service
        const data = await gbuSearchService.aggregateFilters<FilterChip>({
          endpoint: new URL(`${host}${SEARCH_FILTER_SERVICE_SEARCH}/aggregate`),
          appliedFilters: { ...filters },
          sortCriteria,
          tenantId: SEARCH_FILTER_TENANT_ID,
          userRole: SEARCH_FILTER_USER_ROLE,
          customerId: SEARCH_FILTER_CUSTOMER_ID,
          signal: componentAbortController,
        });
        items = data.items || [];
        totalResults = data.totalResults;
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
      }

      return {
        data: items,
        totalCount: totalResults,
      };
    },
    [
      gbuSearchService,
      host,
      SEARCH_FILTER_SERVICE_SEARCH,
      SEARCH_FILTER_TENANT_ID,
      SEARCH_FILTER_USER_ROLE,
      SEARCH_FILTER_CUSTOMER_ID,
      componentAbortController,
      showEmptyState,
    ]
  );

  /**
   * Sets the view collection type on selected context value changed
   *
   * @param {CustomEvent} e - Select context change event
   */
  const selectContextChanged = (e: CustomEvent): void => {
    setCurrentView(e.detail.value);
  };

  const contextDataProvider = useMutableArrayDataProvider(SELECT_VIEW_CONTEXT_ITEMS, {
    keyAttributes: 'value',
  });

  return (
    <>
      <GbuCMessageBanner
        type={'section'}
        data={
          new ArrayListDataProvider(
            [
              {
                id: 'warning1',
                severity: 'warning',
                summary: 'GbuSmartFilterSearch has been deprecated. Use GbuSmartSearch instead.',
                closeAffordance: 'off',
              },
            ],
            { keyAttributes: 'id' }
          )
        }
      />
      <GbuSmartFilterSearch
        showAllTotalCount={true}
        askHint={'Search filter placeholder'}
        displayMode={'mixed'}
        className="gbu-demo-search-filter"
        displayOptions={SEARCH_FILTER_DISPLAY_OPTIONS}
        suggestionOptions={SUGGESTION_DATA_PROVIDER_CONFIGURATION}
        resultsData={fetchResultCallback}
        resultsDataOptions={RESULT_DATA_OPTIONS}
        suggestionFilters={fetchRecommendedFilters}
        suggestions={fetchSuggestionFilters}
        filtersMetadata={FILTER_METADATA}
        filterAggregation={fetchDynamicSmartFilterAggregates}
        smartFilterTranslations={SMART_FILTER_TRANSLATIONS}
        pageSubtitle={'Demo page for search/filter GBU server'}
        timestamp={'2022-03-25'}
        main={(currentView ?? 'list') === 'list' ? ListView : TableContainer}
        queryParams={queryParams}
        setQueryParams={setQueryParams}
        selectContext={{
          data: contextDataProvider,
          itemText: 'name',
          labelHint: 'Select collection view',
        }}
        selectContextValue={currentView}
        primaryAction={SEARCH_FILTER_PRIMARY_ACTION}
        onselectContextValueChanged={selectContextChanged}
        onvalueChanged={({ detail }) => {
          console.log('changed', detail);
        }}
        delay={350}
      />
    </>
  );
};

const WrappedSmartFilters: FunctionalComponent = WithSmartSearchContext(SmartSearchFilter);
export default WrappedSmartFilters;
