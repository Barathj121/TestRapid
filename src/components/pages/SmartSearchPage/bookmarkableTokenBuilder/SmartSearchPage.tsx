import type { FunctionalComponent, VNode } from 'preact';
import { useRef, useState } from 'preact/hooks';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, useConfiguration, type SearchConfig } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate, GbuSmartSearch, GbuCButton } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import { BookmarkableTokenBuilder } from 'oj-sp/smart-search-resources/strategies/BookmarkableTokenBuilder';
import { addDesignationFilter, addSalaryFilter, removeDesignationFilter, removeSalaryFilter } from './util';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - BookmarkableTokenBuilder & Applied Filters',
    pageSubtitle: 'Demonstrating using appliedFilters prop to programmatically set applied filters',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-bookmarkable-token-builder',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
    enableBookmarking: true,
  });

  const [filters, setFilters] = useState<string | undefined>();
  const builderRef = useRef(new BookmarkableTokenBuilder([]));

  /**
   * Handler to reset the token and builder
   */
  const handleReset = (): void => {
    // Reset the builder ref to a new instance
    builderRef.current = new BookmarkableTokenBuilder([]);
    setFilters('[]');
  };

  return (
    <GbuSmartSearchPage
      search={
        <>
          <GbuSmartSearch appliedFilters={filters} />
          <div class="oj-sm-margin-3x-top">
            <GbuCButton
              class="oj-button-sm oj-sm-margin-1x-end"
              label="Add Designation Filter"
              onojAction={() => setFilters(addDesignationFilter(builderRef.current))}
            />
            <GbuCButton
              class="oj-button-sm oj-sm-margin-1x-end"
              label="Remove Designation Filter"
              onojAction={() => setFilters(removeDesignationFilter(builderRef.current))}
            />

            <GbuCButton
              class="oj-button-sm oj-sm-margin-1x-end"
              label="Add Salary Filter"
              onojAction={() => setFilters(addSalaryFilter(builderRef.current))}
            />
            <GbuCButton
              class="oj-button-sm oj-sm-margin-1x-end"
              label="Remove Salary Filter"
              onojAction={() => setFilters(removeSalaryFilter(builderRef.current))}
            />

            <GbuCButton label="clear appliedFilters" onojAction={handleReset} />
          </div>
        </>
      }
    >
      <GbuListView
        class="oj-sm-margin-10x-top"
        data={searchResultsDp}
        scrollPolicy="loadMoreOnScroll"
        scrollPolicyOptions={{ fetchSize: 10, scroller: document.documentElement }}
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
