import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, SmartSearchPageProvider, useSmartSearch, useConfiguration, type SearchConfig } from '@gbu/rapid-providers';
import { SmartSearchPageTableContainer } from './SmartSearchPageTableContainer';
import { configurationDefaults } from '../../../../constants/configuration';
import { exampleSearchConfig } from '../searchConfig.const';

/**
 * table view implementation with collection container
 *
 * @returns Functional Component
 */
export const SmartSearchPageCollection: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Smart Search Page - Table with Collection Container',
    pageSubtitle: 'Simplest implementation with collection container and table view.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-table-container',
    layout: 'fixedWidth',
  });

  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);
  const { searchResultsDp, setSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
  });

  return (
    <SmartSearchPageTableContainer
      dataProvider={searchResultsDp}
      onRowChanged={(dp) => {
        setSearchResultsDp(dp);
      }}
    />
  );
};

/**
 * Provider
 *
 * @description
 * @returns Smart search container with provider
 */
export default function SmartSearchTableContainerProvider(): VNode {
  return (
    <SmartSearchPageProvider>
      <SmartSearchPageCollection />
    </SmartSearchPageProvider>
  );
}
