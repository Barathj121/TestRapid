import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  getGiuServiceRecentSearches,
  publishGiuServiceRecentSearches,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { configurationDefaults } from '../../../../constants/configuration';
import { exampleSearchConfig } from '../searchConfig.const';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the recent searches example page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT, SEARCH_FILTER_SERVICE_RECENTSEARCHES } =
    useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Recent Searches Custom Callbacks',
    pageSubtitle: 'Implementation showing integration of custom recent searches service using custom callbacks',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-recent-searches-custom-callbacks',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    recentSearchCallbacks: {
      /**
       * Called when adding/removing a filter chip and populates the recent searches chips and suggestions.
       *
       * @param subject Unused but passed for completeness, used by boss services (which are not used here).
       * @param options The data provider options/information on filter chips and search info.
       * @param fetchClient Optional custom fetch client (must be compatible with fetch)
       */
      getRecentSearches: async (subject, options, fetchClient) => {
        return await getGiuServiceRecentSearches(
          subject,
          options,
          `${SEARCH_FILTER_SERVICE_RECENTSEARCHES}/autocomplete`,
          'tenant123',
          'customer123',
          undefined, // Optional additional headers to add to the service call.
          fetchClient
        );
      },
      /**
       * Called 4 seconds after the search bar loses focus (this is controlled by the search) for publishing the recent search to our backend.
       *
       * @param subject Unused but passed for completeness, used by boss services (which are not used here).
       * @param options The data provider options/information on filter chips and search info.
       * @param fetchClient Optional custom fetch client (must be compatible with fetch)
       */
      publishRecentSearch: async (subject, options, fetchClient) => {
        await publishGiuServiceRecentSearches(
          subject,
          options,
          SEARCH_FILTER_SERVICE_RECENTSEARCHES,
          'tenant123',
          'customer123',
          undefined, // Optional headers to pass to the service.
          fetchClient
        );
      },
    },
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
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
