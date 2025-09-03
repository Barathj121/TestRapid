import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, type SearchConfig, useConfiguration } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import { processFilterCriterion, type SmartSearchPayload } from '@gbu/rapid-providers';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Custom Callbacks',
    pageSubtitle: 'Implements custom callbacks for working with custom services',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-custom-callbacks',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    /**
     * RESTDataProvider fetch first request callback for generating a request object.
     *
     * @param options The options from the RESTDataProvider.
     * @returns Request The request object for making the request to your custom endpoint.
     */
    searchDpFetchFirstRequestCallback: async (options) => {
      const url = new URL(options.url);
      const { filterCriterion, offset } = options.fetchParameters;

      let smartSearchPayload: SmartSearchPayload = {
        filters: [],
      };

      if (filterCriterion) {
        smartSearchPayload = processFilterCriterion(filterCriterion, exampleSearchConfig);
      }

      return new Request(`${url.href}?offset=${offset}&limit=25`, {
        method: 'POST',
        body: JSON.stringify(smartSearchPayload),
      });
    },
    /**
     * RESTDataProvider fetch first response callback that processes the response of the request callback.
     *
     * @param params The data from the request response.
     * @returns object The formatted data.
     */
    searchDpFetchFirstResponseCallback: async (params) => {
      const { body } = params;
      const { items, totalResults, offset } = body;
      const mappedItems = items.map((item) => {
        if (item._source) {
          return {
            ...item._source,
            id: item._id,
          };
        }
        return {
          ...item,
          id: `${item.firstName}-${item.lastName}`,
          value: item.firstName,
          label: item.firstName,
        };
      });

      return { data: mappedItems, totalSize: totalResults, hasMore: offset + mappedItems.length < totalResults };
    },
    /**
     * RESTDataProvider fetch first request callback for generating a request object.
     *
     * @param options The options from the RESTDataProvider.
     * @returns Request The request object for making the request to your custom endpoint.
     */
    autocompleteDpFetchFirstRequestCallback: async (options) => {
      const url = new URL(options.url);
      const { filterCriterion, offset } = options.fetchParameters;

      let smartSearchPayload: SmartSearchPayload = {
        filters: [],
      };

      if (filterCriterion) {
        smartSearchPayload = processFilterCriterion(filterCriterion, exampleSearchConfig);
      }

      return new Request(`${url.href}?offset=${offset}&limit=25`, {
        method: 'POST',
        body: JSON.stringify(smartSearchPayload),
      });
    },
    /**
     * RESTDataProvider fetch first response callback that processes the response of the request callback.
     *
     * @param params The data from the request response.
     * @returns object The formatted data.
     */
    autocompleteDpFetchFirstResponseCallback: async (params) => {
      const { body } = params;
      const mappedItems = body.items.map((item) => {
        const key = `${item.firstName} ${item.lastName}`;

        return {
          key,
          keyToLower: key.toLowerCase(),
        };
      });
      return { data: mappedItems, hasMore: false };
    },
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
