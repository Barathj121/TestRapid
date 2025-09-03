import type { FunctionalComponent, VNode } from 'preact';
import { useMemo } from 'preact/hooks';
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
import { exampleSearchConfig } from './searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import { RESTDataProvider } from 'ojs/ojrestdataprovider';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SEARCH_FILTER_SERVICE_SEARCH, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } =
    useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Dynamic Filters (Custom REST Data Providers)',
    pageSubtitle: 'Implementation of the smart search with dynamic filters using custom REST Data Providers.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-dynamic-filters-custom-data-providers',
    layout: 'fixedWidth',
  });

  const aggregationDps = useMemo(() => {
    const dpMapping = {};

    Object.keys(exampleSearchConfig.filters).forEach((filterName) => {
      const filter = exampleSearchConfig.filters[filterName];

      if (filter && (filter.type === 'single' || filter.type === 'multiple')) {
        dpMapping[filterName] = new RESTDataProvider<string, unknown>({
          keyAttributes: 'value',
          url: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/aggregate`,
          capabilities: {
            filter: {
              textFilter: 'filter',
              textFilterMatching: {
                matchBy: ['phrase', 'contains', 'startsWith', 'endsWith', 'empty', 'not-empty'],
              },
              operators: ['$eq', '$co'],
            },
          },
          transforms: {
            fetchFirst: {
              /**
               * The function to generate the request object for the dependent filter results
               *
               * @param options The parameters for the request from the provider and component
               * @returns Request The request object for dependent filter results
               */
              request: async (options) => {
                const url = new URL(options.url);
                const { filterCriterion, offset, sortCriteria } = options.fetchParameters;

                let smartSearchPayload: SmartSearchPayload = {
                  filters: [],
                  sort: [],
                };

                if (filterCriterion) {
                  smartSearchPayload = processFilterCriterion(filterCriterion, exampleSearchConfig);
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
               * Formats the response for the executed request.
               *
               * @param options The body response from the request and additional data provider options.
               * @returns Promise<{}> The desired shape of data for the request response
               */
              response: async (options) => {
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
            },
          },
        } as RESTDataProvider.Options<string, unknown>);
      }
    });

    return dpMapping;
  }, [host, SEARCH_FILTER_SERVICE_SEARCH]);

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    aggregationDps,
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
