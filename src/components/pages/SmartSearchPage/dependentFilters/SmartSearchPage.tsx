import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, type SearchConfig, useConfiguration } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from './searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';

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
    pageTitle: 'Smart Search Page - Dependent Filters (Service Integration)',
    pageSubtitle: 'Dependent filters implementation using a Mock Service',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-dependent-filters',
    layout: 'fixedWidth',
  });

  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SEARCH_FILTER_SERVICE_SEARCH } = useConfiguration(configurationDefaults);

  const { searchResultsDp: smartSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    dependentFiltersEndpoint: `${host}${SEARCH_FILTER_SERVICE_SEARCH}/dependent-filters`,
    dependentFiltersConfig,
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
