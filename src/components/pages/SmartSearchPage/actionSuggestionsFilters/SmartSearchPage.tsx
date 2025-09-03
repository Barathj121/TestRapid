import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useSmartSearch,
  SmartSearchPageProvider,
  useConfiguration,
  type SearchConfig,
  type ActionData,
  useMutableArrayDataProvider,
} from '@gbu/rapid-providers';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuListItemTemplate, GbuCMessageToast } from '@gbu/rapid-components';
import { BadgePosition, BadgeStatus } from 'oj-sp/common/badge';
import { exampleSearchConfig } from '../searchConfig.const';
import { configurationDefaults } from '../../../../constants/configuration';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { useCallback, useMemo, useState } from 'preact/hooks';

/**
 * Type for Messages
 */
export interface Messages {
  id: string;
  severity: string;
  summary: string;
  value: number;
}

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the action suggestions filters page.
 */
export const SmartSearchPage: FunctionalComponent = () => {
  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);
  const [toastMessage] = useState(useMutableArrayDataProvider<Messages>([], { keyAttributes: 'id' }));
  const actionData = useMemo(() => {
    return new ArrayDataProvider<string, ActionData[]>(
      [
        { id: 'edit', icon: { class: 'oj-ux-ico-transfer-order', altText: 'Edit Orders' }, label: 'Edit Orders' },
        { id: 'remove', icon: { class: 'oj-ux-ico-purchase-order', altText: 'Remove Orders' }, label: 'Remove Orders' },
      ] as ActionData[],
      { keyAttributes: 'id' }
    );
  }, []);

  usePageHeader({
    pageTitle: 'Smart Search Page - Action Suggestions Filters',
    pageSubtitle: 'Implementation demoing action filter types.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-action-suggestions-filters',
    layout: 'fixedWidth',
  });

  /**
   * Triggered when the close button in the toast message has been clicked
   */
  const handleCloseAction = useCallback(
    (event) => {
      let data = toastMessage.data.slice();
      const closeMessageKey = event.detail.data.id;
      data = data.filter((message) => message.id !== closeMessageKey);
      toastMessage.data = data;
    },
    [toastMessage]
  );

  /**
   * Triggered when the user clicks on any action-suggestion filters
   */
  const showToastMessage = useCallback(
    (message): void => {
      const data: Messages[] = toastMessage.data.slice();
      data.push({
        id: 'action_confirmation',
        severity: 'confirmation',
        summary: message,
        value: 1000,
      });
      toastMessage.data = data;
    },
    [toastMessage]
  );

  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    actionData,
    /**
     * Callback for when a action item is clicked on.
     *
     * @param event The event for the item that was clicked on.
     */
    onActionItemAction: (event) => {
      showToastMessage(`${event.detail.data.label}`);
    },
    autocompleteKeys: ['firstName', 'lastName'],
  });

  return (
    <>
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
      <GbuCMessageToast data={toastMessage} onojClose={handleCloseAction} />
    </>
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
