import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  type SmartSearchPayload,
  processFilterCriterion,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import { useMemo } from 'preact/hooks';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT, SEARCH_FILTER_SERVICE_SEARCH } =
    useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Dynamic Filters Custom Callbacks',
    pageSubtitle: 'Implementation of the smart search with dynamic filters using custom callbacks.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-dynamic-filters-custom-callbacks',
    layout: 'fixedWidth',
  });

  const aggregationDpsCallbacks = useMemo(() => {
    const callbackMapping = {};

    Object.keys(exampleSearchConfig.filters).forEach((filterName) => {
      const filter = exampleSearchConfig.filters[filterName];

      if (filter && (filter.type === 'single' || filter.type === 'multiple')) {
        callbackMapping[filterName] = {
          /**
           * Fetch first request callback for the RESTDataProvider.
           * Use this callback to generate a request to your custom service.
           *
           * @param options The options form the RESTDataProvider.
           * @param searchConfig The user defined search config.
           */
          fetchFirstRequestCallback: async (options, searchConfig) => {
            const url = new URL(options.url);
            const { filterCriterion, offset, sortCriteria } = options.fetchParameters;

            let smartSearchPayload: SmartSearchPayload = {
              filters: [],
              sort: [],
            };

            if (filterCriterion && searchConfig) {
              smartSearchPayload = processFilterCriterion(filterCriterion, searchConfig);
            }

            if (sortCriteria?.length) {
              smartSearchPayload.sort = sortCriteria;
            }

            smartSearchPayload.selectedFilter = filter.backendFieldName;

            return new Request(`${url.href}?offset=${offset}&limit=25`, {
              method: 'POST',
              body: JSON.stringify(smartSearchPayload),
            });
          },
          /**
           * Fetch first response callback for RESTDataProvider.
           * Use this callback to format the response from your service so it has the label, count, and value keys in an array of data.
           *
           * @param options The options for the RESTDataProvider.
           */
          fetchFirstResponseCallback: async (options) => {
            const { body } = options;
            return {
              data: body.items.map((item) => {
                return {
                  label: item.label,
                  value: item.value,
                  count: item.count,
                };
              }),
              totalCount: body.totalResults,
            };
          },
        };
      }
    });

    return callbackMapping;
  }, []);

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    aggregationEndpoint: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/aggregate`,
    aggregationDpsCallbacks,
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
              { primaryText: item.data.joined, tertiaryText: item.data.designation },
              { primaryText: item.data.salary },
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
