import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, type SearchConfig } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { resultsData } from './resultsData.const';
import { exampleSearchConfig } from './searchConfig.const';
import { useMemo } from 'preact/hooks';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import ArrayDataProvider from 'ojs/ojarraydataprovider';

/**
 * Interface for nested item source object
 */
export interface ItemSource {
  tenant_id: string;
  lastName: string;
  image: string;
  address: string;
  firstName: string;
  gender: string;
  interests: string;
  age: number;
  maritalStatus: Array<unknown> | string;
  email: string;
  status: string;
  designation?: string;
  occupation?: {
    designation?: string;
    details?: {
      salary?: number;
    };
  };
}
/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Smart Search Page - Dependent Filters',
    pageSubtitle: 'In memory only implementation with dependent filters',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-dependent-filters-in-memory',
    layout: 'fixedWidth',
  });

  const customSearchResultsDp: ListDataProviderView<number, unknown, string, unknown> = useMemo(() => {
    return new ListDataProviderView(
      new ArrayDataProvider(
        resultsData.items.map((item) => {
          const itemSource = item._source as ItemSource;
          itemSource.occupation = { designation: itemSource.designation };
          delete itemSource.designation;
          return itemSource;
        })
      )
    );
  }, []);

  const { searchResultsDp: smartSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    /**
     * searchResultsDp only accepts the first non-falsy value to be set.
     * To update, use setSearchResultsDp returned from useSmartSearch
     */
    searchResultsDp: customSearchResultsDp,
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
