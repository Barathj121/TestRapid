import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  computeCounts,
  relevanceRanking,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT, SEARCH_FILTER_SERVICE_SEARCH } =
    useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Mutually Exclusive Filters',
    pageSubtitle: "Implementation of smart search with service filter metadata to display mutually exlusive filter chips ('Age' and 'Designation').",
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-mutually-exclusive-filters',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    filterMetadataEndpoint: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/filters`, // this endpoint value is passed along to the context values in the below functions
    filterMetadataCallbacks: {
      /**
       * Example callback function for computing the counts of the suggested filters.
       *
       * @param context useRef value that you can assign values to, and will be passed to the relevanceRanking callback.
       * @param params The applied and suggested filters.
       */
      computeCounts: async (context, params) => {
        // we reuse our own logic here, but you can provide your own to compute counts.
        /**
         * to modify the counts of the filter suggestions, you would modify the
         * params.suggestionFilters[*].ghost.count = 1000
         * values of the suggestionFilters
         */
        return await computeCounts(context, params);
      },
      /**
       * Relevance ranking function that allows for removing a suggested filter based on arbitrary conditions.
       *
       * @param context The context, initially set in the computeCounts function above.
       * @param params The current suggestionFilters.
       */
      relevanceRanking: async (context, params) => {
        const appliedFilterLabels = context.current.appliedFilters.map((filter) => filter.label);
        if (appliedFilterLabels.includes('Age') || appliedFilterLabels.includes('Designation')) {
          const removeLabel = appliedFilterLabels.includes('Age') ? 'Designation' : 'Age';
          const index = params.suggestionsFilters.findIndex((f) => f.label === removeLabel);
          if (index !== -1) {
            params.suggestionsFilters.splice(index, 1);
          }
        }

        return await relevanceRanking(context, params);
      },
    },
    tenantId: 'tenant123',
    customerId: 'customer123',
    autocompleteKeys: ['firstName', 'lastName'],
  });

  return (
    <GbuSmartSearchPage>
      <GbuListView
        class="oj-sm-margin-10x-top"
        data={searchResultsDp}
        scrollPolicy="loadMoreOnScroll"
        scrollPolicyOptions={{ fetchSize: 25, scroller: document.documentElement }}
      >
        <template
          slot="itemTemplate"
          render={(item) => {
            const columns = [
              { primaryText: item.data.firstName, secondaryText: item.data.lastName, tertiaryText: item.data.email },
              { primaryText: item.data.joined, tertiaryText: item.data.occupation.designation },
              { primaryText: item.data.occupation.details.salary },
            ];
            const badge = {
              position: BadgePosition.leading,
              status: BadgeStatus.default,
              text: item.data.status,
            };
            const selector = {
              rowKey: item.data.id,
            };
            const primaryAction = {
              label: 'Action',
            };

            return <GbuListItemTemplate badge={badge} columns={columns} primaryAction={primaryAction} selector={selector} />;
          }}
        />
        <template slot="noData" render={() => <GbuEmptyState primaryText="No records found" />} />
      </GbuListView>
    </GbuSmartSearchPage>
  );
};

/**
 * Wrapper for adding providers.
 *
 * @returns VNode The wrapped page in providers.
 */
export default function SmartSearchPageWithProvider(): VNode {
  return (
    <SmartSearchPageProvider>
      <SmartSearchPage />
    </SmartSearchPageProvider>
  );
}
