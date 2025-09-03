import type { FunctionalComponent, VNode } from 'preact';
import { usePage, usePageHeader, SmartSearchPageProvider, useSmartSearch, useConfiguration, type SearchConfig } from '@gbu/rapid-providers';
import { configurationDefaults } from '../../../../constants/configuration';
import { exampleSearchConfig } from '../searchConfig.const';
import { GbuAvatar, GbuButton, GbuCollectionContainer, GbuListItemLayout, GbuListView } from '@gbu/rapid-components';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import type { JetElementCustomEventStrict } from 'ojs/index';

/**
 * Defines different kinds of colors
 */
type ColorType = 'orange' | 'green' | 'teal' | 'blue' | 'slate' | 'neutral' | 'mauve' | 'pink' | 'purple' | 'lilac' | 'gray' | 'red' | 'forest';

/**
 * Specifies layout context or sort options.
 *
 * @param value Context or sort option value.
 * @param label Context or sort option display label.
 */
type GbuCollectionContainerLayoutOptions = {
  value: string;
  label: string;
};

export const LAYOUT_SORT_OPTIONS: Array<GbuCollectionContainerLayoutOptions> = [
  {
    value: 'age',
    label: 'Age',
  },
  {
    value: 'salary',
    label: 'Salary',
  },
];

/**
 * Generates a cool color for the avatar
 *
 * @returns color
 */
export const backgroundColor = (): ColorType => {
  const colors = ['orange', 'green', 'teal', 'blue', 'slate', 'mauve', 'pink', 'purple', 'lilac', 'gray', 'red', 'forest'];
  return colors[Math.floor(Math.random() * colors.length)] as ColorType;
};

/**
 * listView implementation with collection container
 *
 * @returns Functional Component
 */
export const SmartSearchPage: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Smart Search Page - ListView with Collection Container',
    pageSubtitle: 'Simplest implementation with collection container and list view.',
    showHeader: false,
  });

  usePage({
    id: 'smart-search-page-list-view-container',
    layout: 'fixedWidth',
  });

  const { host, SMART_SEARCH_PAGE_SEARCH_ENDPOINT, SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT } = useConfiguration(configurationDefaults);
  const { searchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig as SearchConfig,
    searchEndpoint: `${host}${SMART_SEARCH_PAGE_SEARCH_ENDPOINT}`,
    autocompleteEndpoint: `${host}${SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT}`,
    autocompleteKeys: ['firstName', 'lastName'],
  });

  return (
    <GbuSmartSearchPage>
      <GbuCollectionContainer
        class="gbu-listView-collection-container"
        selectedSortValue={''}
        onselectedSortValueChanged={(e: JetElementCustomEventStrict<string>) => {
          if (searchResultsDp != null) {
            searchResultsDp.sortCriteria = [
              {
                attribute: e.detail.value as never,
                direction: 'ascending',
              },
            ];
          }
        }}
        layoutSortOptions={LAYOUT_SORT_OPTIONS}
        displayOptions={{ columns: 'off', add: 'off', delete: 'off', selector: 'off', export: 'off' }}
      >
        <GbuListView
          class="oj-sm-margin-10x-top oj-sm-margin-7x-start"
          data={searchResultsDp}
          scrollPolicy="loadMoreOnScroll"
          scrollPolicyOptions={{ fetchSize: 25, scroller: 'html' }}
        >
          <template
            slot="itemTemplate"
            render={({ data }) => (
              <GbuListItemLayout>
                <GbuAvatar
                  background={backgroundColor()}
                  slot={'leading'}
                  role={'img'}
                  size={'sm'}
                  initials={`${data.firstName?.[0]} ${data.lastName?.[0]}`}
                />
                <div class="oj-typography-body-md oj-typography-bold">
                  {data.firstName} {data.lastName} ({data.age})
                </div>
                <div slot="secondary" class="oj-typography-body-sm">
                  {data.occupation.designation}
                </div>
                <div slot="tertiary" class="oj-typography-body-xs oj-text-color-secondary">
                  {data.email}
                </div>
                <div slot="quaternary" className={`oj-badge oj-badge-subtle ${data.status === 'terminated' ? 'oj-badge-danger' : 'oj-badge-info'}`}>
                  {data.status}
                </div>
                <div slot="action">
                  <GbuButton>Action</GbuButton>
                </div>
              </GbuListItemLayout>
            )}
          />
        </GbuListView>
        ;
      </GbuCollectionContainer>
    </GbuSmartSearchPage>
  );
};

/**
 * Provider
 *
 * @description
 * @returns Smart search container with provider
 */
export default function SmartSearchPageWithProvider(): VNode {
  return (
    <SmartSearchPageProvider>
      <SmartSearchPage />
    </SmartSearchPageProvider>
  );
}
