import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  type NavigationData,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { useNavigate } from 'react-router-dom';
import { useMemo } from 'preact/hooks';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the navigation filters page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);
  const navigate = useNavigate();
  const navigationData = useMemo(() => {
    return new ArrayDataProvider<string, NavigationData[]>(
      [
        { id: 'welcome', overline: 'Demo', highlightText: 'Welcome Page', secondary: 'Page Template', trailing: 'Template' },
        { id: 'guided-process', overline: 'Demo', highlightText: 'Guided Process Page', secondary: 'Page Template', trailing: 'Template' },
      ] as NavigationData[],
      { keyAttributes: 'id' }
    );
  }, []);

  usePageHeader({
    pageTitle: 'Smart Search Page - Navigation Filters',
    pageSubtitle: 'Implementation demoing navigation filter types.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-navigation-filters',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    // If you would like to customize the layout of the navigation items, add the following property ->
    // navigationItemTemplate: (event) => {
    //   console.log(event);  // event.data can be cast to any format, via -> event.data as { text: string; };
    //   return <>Markup</>;
    // },
    navigationData,
    /**
     * Callback for when a navigation item is clicked on.
     *
     * @param event The event for the item that was clicked on.
     */
    onNavigationItemAction: (event) => {
      navigate(`/${event.detail.data.id}`);
    },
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
