import type { FunctionalComponent } from 'preact';
import { useState, useCallback } from 'preact/hooks';
import type { JetElementCustomEvent } from 'ojs/index';
import type { DataProvider } from 'ojs/ojdataprovider';
import {
  usePage,
  usePageHeader,
  useSuggestionDataProvider,
  useSuggestionFilterDataProvider,
  useMutableArrayDataProvider,
} from '@gbu/rapid-providers';
import { GbuMessages } from '@gbu/rapid-components';
import basicPageCss from './Basic.module.scss';
import './Basic.scss';
import {
  HEADER_CONTEXTUAL_INFO,
  HEADER_PRIMARY_ACTION,
  HEADER_SECONDARY_ACTION,
  type SECONDARY_ACTIONS,
  SELECTED_CONTEXT_ITEMS,
  SUGGESTIONS,
  SUGGESTION_DP_CONFIGURATION,
  SUGGESTION_FILTERS,
} from './Basic.const';
import type { Employee } from './Basic.types';
import type { GbuSmartFilterSearchFetchDataLoadCallback, Primitive } from '@gbu/rapid-models';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';
import 'oj-sp/smart-filters/loader';

/**
 * Shorthand for fetch callback type
 */
type FetchSuggestionFilter = GbuSmartFilterSearchFetchDataLoadCallback<FilterChip>;

/**
 * Shorthand for fetch callback type
 */
type FetchSuggestion = GbuSmartFilterSearchFetchDataLoadCallback<Employee>;

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const Basic: FunctionalComponent = () => {
  const [, setAppliedFilters] = useState<FilterChip[]>([]);
  const [toastMessage, setToastMessage] = useState<object[]>([]);

  const toastMessagesData = {
    id: 'confirmation1',
    severity: 'confirmation',
    summary: 'Action triggered, check appliedFilter state',
  };

  /**
   * Fetch recommended filters callback function.
   *
   * @returns {Promise} - fetch data / more data callback function
   */
  const fetchSuggestionFilter: FetchSuggestionFilter = useCallback(async () => {
    // a service fetch can be performed here
    return {
      data: SUGGESTION_FILTERS,
      totalCount: SUGGESTION_FILTERS.length,
    };
  }, []);

  /**
   * Fetch suggestions / autocomplete callback function.
   */
  const fetchSuggestions: FetchSuggestion = useCallback(async () => {
    // a service fetch can be performed here
    return {
      data: SUGGESTIONS,
      totalCount: SUGGESTIONS.length,
    };
  }, []);

  const suggestionFilters = useSuggestionFilterDataProvider(fetchSuggestionFilter) as DataProvider<Primitive, FilterChip>;
  const suggestions = useSuggestionDataProvider(fetchSuggestions, SUGGESTION_DP_CONFIGURATION) as DataProvider<Primitive, Employee>;

  const selectContextProvider = useMutableArrayDataProvider(SELECTED_CONTEXT_ITEMS, {
    keyAttributes: 'value',
  });

  /**
   * Triggered when a secondary action item is selected
   *
   * @param root0 - Custom Event
   * @param root0.detail - Custom event details
   */
  const secondaryActionCallback = ({ detail }: JetElementCustomEvent<{ secondaryItem: SECONDARY_ACTIONS }>): void => {
    switch (detail.secondaryItem) {
      case 'secondary_action_1':
        setToastMessage([]);
        requestAnimationFrame(() => {
          setToastMessage([toastMessagesData]);
        });
    }
  };

  usePageHeader({
    showHeader: true,
    pageTitle: 'Page Header Demo',
    pageSubtitle: 'Page Header Demo Subtitle',
    avatar: {
      src: '',
      initials: 'TE',
    },
    timestamp: new Date().toISOString(),
    displayOptions: {
      goToParent: true,
      contextualInfoLabel: false,
      inFlowBack: false,
      mobileMenu: true,
      switcherSearch: true,
    },
    // The contextual info is a label-value description list located in the header.
    // For an example, remove the smartFilters and search properties from this configuration - they are exclusive
    // Or see the #/general-overview example page
    contextualInfo: HEADER_CONTEXTUAL_INFO,

    // To enable the search slot in the header uncomment the following code.
    // The search property enables the injection of a custom template/component inside the header
    // This property will disable the contextualInfo and the smartFilters property
    // For example, see the Basic Demo Page, or enable the following code
    // search: <SampleSearchSlot content="Test" />,

    // Smart filters is a in-header integrated example
    // This property will override the contextual info property,
    // and will be overridden by the search slot content property
    // For a advanced example how to use the smartFilters see the
    // SmartSearchFilter demo page.
    smartFilters: {
      appliedFilters: [],
      askHint: 'Search placeholder',
      autofocus: true,
      expanded: 'true',
      suggestions,
      suggestionFilters,
      totalCount: 100,
      translations: {
        msgNoData: 'No Data',
      },
    },
    /**
     * Triggered when any property in the smart filter subcomponent changes
     * for example when the smart filters change
     *
     * @param root0 - Change custom event
     * @param root0.detail - Change event detail
     */
    onsmartFiltersChanged: ({ detail }): void => {
      setAppliedFilters(detail.value.appliedFilters);
      if (detail.value.appliedFilters.length > 0) {
        setToastMessage([]);
        requestAnimationFrame(() => {
          setToastMessage([toastMessagesData]);
        });
      }
    },
    primaryAction: HEADER_PRIMARY_ACTION,
    secondaryActions: HEADER_SECONDARY_ACTION,
    /**
     * Triggered when any of the secondary actions is clicked
     *
     * @param {JetElementCustomEvent} event -
     * @param {JetElementCustomEvent<{ secondaryItem: string }>} event.detail - Custom event detail
     */
    onspSecondaryAction: secondaryActionCallback,

    selectContext: {
      data: selectContextProvider,
      labelHint: 'Context',
      itemText: 'displayLabel',
      secondaryText: 'secondaryText',
      avatar: {
        initials: 'avatarInitials',
      },
    },
    selectContextValue: 'first',
  });

  usePage({
    mode: 'light',
    theme: 'lilac',
    overrideGlobalSplitBackgroundPosition: 150,
    id: 'basic',
    layout: 'fixedWidth',
  });

  return (
    <div class={'oj-bg-body oj-gbu-example-global'}>
      <div class="oj-sm-padding-3x-top oj-md-padding-6x-top oj-sm-only-margin-3x-horizontal oj-md-only-margin-6x-horizontal oj-lg-margin-10x-horizontal oj-lg-padding-2x-horizontal">
        <p class={basicPageCss.bold}>Basic page with page header example!</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ipsum nulla, varius ac luctus tristique, lacinia laoreet leo.
          Pellentesque ac justo augue. Nullam et velit sed tortor molestie facilisis. Nam porttitor hendrerit felis, ut tristique leo luctus vitae.
          Interdum et malesuada fames ac ante ipsum primis in faucibus. Vivamus a lacus nisi. Vivamus tempus sagittis ullamcorper. Ut augue mi,
          facilisis sit amet ante luctus, ultricies cursus velit. Praesent ultricies libero vel lobortis tempus. Phasellus porta, justo non lacinia
          faucibus, justo nisl suscipit neque, in bibendum diam sem non arcu. Nam malesuada eleifend rutrum. Ut at consectetur massa. Aenean non
          molestie nulla. Morbi aliquam orci eu nisl ornare dapibus. Aliquam pellentesque mauris arcu, at dictum nunc interdum id.
        </p>
        <p>
          Aliquam accumsan venenatis eros id laoreet. Nunc molestie libero odio, et hendrerit magna vestibulum a. In vitae nibh id ipsum varius
          tincidunt nec at risus. Duis lacinia dignissim nisi, vitae pretium augue dignissim et. Vestibulum ante ipsum primis in faucibus orci luctus
          et ultrices posuere cubilia curae; Quisque sit amet est vitae turpis efficitur congue semper et orci. Orci varius natoque penatibus et
          magnis dis parturient montes, nascetur ridiculus mus. Curabitur ut lectus ipsum. Nullam ex ante, aliquet vel porttitor sed, bibendum sit
          amet lorem. Integer ac nunc porta, tincidunt lectus ac, sollicitudin dui. Donec cursus tempor luctus. Vivamus vitae dui eget ex sollicitudin
          ullamcorper vitae at orci.
        </p>
      </div>
      {toastMessage.length > 0 && <GbuMessages position={{}} messages={toastMessage} display="notification" displayOptions={{ category: 'none' }} />}
    </div>
  );
};

export default Basic;
