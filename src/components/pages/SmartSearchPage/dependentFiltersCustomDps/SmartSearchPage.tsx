import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  type SearchConfig,
  useConfiguration,
  defaultRestDpFetchFirstRequestCallback,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from './searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import { RESTDataProvider } from 'ojs/ojrestdataprovider';

const dependentFiltersConfig = {
  gender: { dependentFilterIds: ['firstName'] },
};

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Smart Search Page - Dependent Filters (Custom DPs)',
    pageSubtitle: 'Dependent filters implementation using a Custom Data Providers',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-dependent-filters-custom-dps',
    layout: 'fixedWidth',
  });

  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SEARCH_FILTER_SERVICE_SEARCH } = useConfiguration(configurationDefaults);

  const { searchResultsDp: smartSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    dependentFiltersConfig,
    dependentFiltersDps: {
      gender: new RESTDataProvider<string, unknown>({
        keyAttributes: 'value',
        url: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/dependent-filters`,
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
              return await defaultRestDpFetchFirstRequestCallback(options, exampleSearchConfig, 'gender');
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
                  };
                }),
              };
            },
          },
        },
      } as RESTDataProvider.Options<string, unknown>),
    },
  });

  return (
    <GbuSmartSearchPage>
      <GbuListView
        class="oj-sm-margin-10x-top"
        data={smartSearchResultsDp}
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
