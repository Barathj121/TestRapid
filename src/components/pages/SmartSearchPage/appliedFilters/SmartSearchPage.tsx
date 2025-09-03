import type { FunctionalComponent, VNode } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, useConfiguration, type SearchConfig } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate, GbuSmartSearch, GbuCButton } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Applied Filters',
    pageSubtitle: 'Demonstrating using appliedFilters prop to programmatically set applied filters',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-applied-filters',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
  });

  const [filters, setFilters] = useState<string | undefined>();

  useEffect(() => {
    setFilters('[["designation",{"value":"President"}]]');
  }, []);

  return (
    <GbuSmartSearchPage
      search={
        <>
          <GbuSmartSearch appliedFilters={filters} />
          <div class="oj-sm-margin-3x-top">
            <GbuCButton
              class="oj-button-sm oj-sm-margin-1x-end"
              label="Set appliedFilters"
              onojAction={() => setFilters('[["salary",{"start":87087,"end":100100}]]')}
            />
            <GbuCButton label="clear appliedFilters" onojAction={() => setFilters('[]')} />
          </div>
        </>
      }
    >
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
