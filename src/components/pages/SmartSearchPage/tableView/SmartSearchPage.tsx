import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, useSmartSearch, SmartSearchPageProvider, useConfiguration, type SearchConfig } from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuCButton, GbuTable } from '@gbu/rapid-components';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';

/**
 *  Example smart search page - table view for RAPID applications.
 *
 *  @returns JSX for the SmartSearchPage - Table page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Table',
    pageSubtitle: 'Simplest implementation utilizing defaults and services',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-table',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
  });

  return (
    <GbuSmartSearchPage>
      <GbuTable
        class="oj-sm-margin-10x-top oj-sm-margin-7x-start"
        data={searchResultsDp}
        scrollPolicy="loadMoreOnScroll"
        scrollPolicyOptions={{ fetchSize: 25, scroller: 'html' }}
        columns={[
          { headerText: 'First Name', field: 'firstName', id: 'firstName', sortable: 'disabled' },
          { headerText: 'Last Name', field: 'lastName', id: 'lastName', sortable: 'disabled' },
          { headerText: 'Email', field: 'email', id: 'email', sortable: 'disabled' },
          { headerText: 'Joined', field: 'dateOfJoining', id: 'dateOfJoining', sortable: 'disabled', width: '13.5rem' },
          { headerText: 'Designation', field: 'occupation.designation', id: 'designation', sortable: 'disabled' },
          { headerText: 'Status', field: 'status', id: 'status', sortable: 'disabled' },
          { headerText: 'Age', field: 'age', id: 'age', sortable: 'disabled' },
          { headerText: 'Salary', field: 'occupation.details.salary', id: 'salary', sortable: 'disabled' },
          { headerText: 'Action', field: 'action', id: 'action', template: 'actionTemplate' },
        ]}
      >
        <template
          slot={'actionTemplate'}
          render={() => {
            return <GbuCButton label="Action" chroming={'solid'} display={'label'} />;
          }}
        />
      </GbuTable>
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
