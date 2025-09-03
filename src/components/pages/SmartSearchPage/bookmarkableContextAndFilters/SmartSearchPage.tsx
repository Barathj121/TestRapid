import type { FunctionalComponent, VNode } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  useRouting,
  type SearchConfig,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig, exampleSearchConfig2 } from './searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';

import ArrayDataProvider from 'ojs/ojarraydataprovider';
import type { GbuHeaderSelectContext } from '@gbu/rapid-models';

const contextItems = [
  {
    name: 'context1',
    value: 'Context 1',
  },
  {
    name: 'context2',
    value: 'context 2',
  },
];

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);
  const { searchResultsDp, setSearchConfig } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
    enableBookmarking: true,
  });

  const { addQueryParameterFunction, getQueryParameterFunction, removeQueryParameterFunction, location } = useRouting();
  const [selectedContext, setSelectedContext] = useState<string>(() => {
    const selectedContextQueryParam = getQueryParameterFunction('selectedContext');
    const selectedContext = selectedContextQueryParam || 'context1';

    const searchConf = selectedContext === 'context1' ? exampleSearchConfig : exampleSearchConfig2;
    setSearchConfig(searchConf);

    return selectedContext;
  });

  usePageHeader({
    pageTitle: 'Smart Search Page - Bookmarkable Context & Filters',
    pageSubtitle: 'Persists filter chips across page header context changes when their filter chip keys match',
    showHeader: false,
    selectContext: {
      data: new ArrayDataProvider(contextItems, { keyAttributes: 'name' }),
      labelHint: 'Context Switcher Test',
      itemText: 'value' as string,
    } as GbuHeaderSelectContext<string>,
    selectContextValue: selectedContext,
    /**
     * Callback for changing the context.
     *
     * @param event The context switch event.
     */
    onselectContextValueChanged: (event) => {
      if (event.detail.updatedFrom === 'internal') {
        const selectedContext = event.detail.value;
        addQueryParameterFunction('selectedContext', selectedContext);
        setSelectedContext(selectedContext);
        const searchConf = selectedContext === 'context1' ? exampleSearchConfig : exampleSearchConfig2;
        setSearchConfig(searchConf);
      }
    },
  });

  usePage({
    id: 'smart-search-page-bookmarkable-context',
    layout: 'fixedWidth',
  });

  // watch for location changes where the url and state don't match,
  //   this would indicate a browser back/forward and we need to resync
  useEffect(() => {
    const urlSelectedContext = getQueryParameterFunction('selectedContext') || 'context1';
    if (urlSelectedContext !== selectedContext) {
      removeQueryParameterFunction('filterCriterion');
      setSelectedContext(urlSelectedContext);
      const searchConf = urlSelectedContext === 'context1' ? exampleSearchConfig : exampleSearchConfig2;
      setSearchConfig(searchConf);
    }
  }, [location, selectedContext, getQueryParameterFunction, removeQueryParameterFunction, setSearchConfig]);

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
