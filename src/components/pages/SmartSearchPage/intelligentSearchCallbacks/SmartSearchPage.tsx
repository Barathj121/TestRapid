import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  offerFiltersForNlpOfText,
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
    pageTitle: 'Smart Search Page - Intelligent Search Callbacks',
    pageSubtitle: 'Implementation of smart search with intelligent search service using callbacks.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-intelligent-search-callbacks',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    intelligentSearchEndpoint: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/intelligent-search`, // this endpoint value is passed along to the context values in the below functions
    intelligentSearchCallbacks: {
      /**
       * Example callback function for sending the input and filter states to
       * an intelligent search endpoint that performs natural language processing.
       *
       * @param context shared search context
       * @param params the input prompt, applied and suggested filters
       */
      offerFiltersForNlpOfText: async (context, params) => {
        // we reuse our own logic here, but a custom implementation can be provided instead
        return await offerFiltersForNlpOfText(context, params);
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
