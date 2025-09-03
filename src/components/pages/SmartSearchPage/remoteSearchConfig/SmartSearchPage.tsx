import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  getMetadata,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { configurationDefaults } from '../../../../constants/configuration';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const {
    METADATA_ENDPOINT,
    host,
    SMART_SEARCH_PAGE_SEARCH_ENDPOINT,
    SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT,
    USER_PARTNER_ID,
    USER_ID,
    USER_TENANT_ID,
    USER_ROLES,
  } = useConfiguration(configurationDefaults);

  usePageHeader({
    pageTitle: 'Smart Search Page - Remote Search Config',
    pageSubtitle: 'Implementation using a remote search config',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-remote-search-config',
    layout: 'fixedWidth',
  });

  const { searchResultsDp } = useSmartSearch({
    /**
     * Demo for fetching a remote search config.
     */
    getSearchConfig: async () => {
      return await getMetadata<SearchConfig>({
        endpoint: new URL(`${host}${METADATA_ENDPOINT}`),
        documentId: 'example-search-config',
        partnerId: USER_PARTNER_ID,
        userId: USER_ID,
        tenantId: USER_TENANT_ID,
        userRoles: USER_ROLES,
      });
    },
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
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
