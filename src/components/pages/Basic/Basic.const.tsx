import type {
  GbuHeaderPrimaryAction,
  GbuHeaderSecondaryActions,
  GbuSmartFilterSearchSuggestionDataProviderOptions,
  Suggestion,
} from '@gbu/rapid-models';
import type { Employee } from './Basic.types';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';

export const HEADER_CONTEXTUAL_INFO = [
  { label: 'Business Unit', value: 'Vision Operations' },
  { label: 'Preparer Id', value: '100.100.004.256.766' },
  { label: 'Requisitioning BUId', value: '204' },
  { label: 'Status', value: 'In Process' },
];

export const SELECTED_CONTEXT_ITEMS = [
  { value: 'first', label: 'First Page', displayLabel: 'First Item', secondaryText: 'First Description', avatarInitials: 'FI' },
  { value: 'second', label: 'Second Page', displayLabel: 'Second Item', secondaryText: 'Second Description', avatarInitials: 'SE' },
  { value: 'third', label: 'Third Page', displayLabel: 'Third Item', secondaryText: 'Third Description', avatarInitials: 'TH' },
  { value: 'fourth', label: 'Fourth Page', displayLabel: 'Fourth Item', secondaryText: 'Fourth Description', avatarInitials: 'FO' },
  { value: 'fifth', label: 'Fifth Page', displayLabel: 'Fifth Item', secondaryText: 'Fifth Description', avatarInitials: 'FI' },
  { value: 'sixth', label: 'Sixth Page', displayLabel: 'Sixth Item', secondaryText: 'Sixth Description', avatarInitials: 'SI' },
  { value: 'seventh', label: 'Seventh Page', displayLabel: 'Seventh Item', secondaryText: 'Seventh Description', avatarInitials: 'SE' },
  { value: 'eighth', label: 'Eighth Page', displayLabel: 'Eighth Item', secondaryText: 'Eighth Description', avatarInitials: 'EI' },
  { value: 'ninth', label: 'Ninth Page', displayLabel: 'Ninth Item', secondaryText: 'Ninth Description', avatarInitials: 'NI' },
  { value: 'tenth', label: 'Tenth Page', displayLabel: 'Tenth Item', secondaryText: 'Tenth Description', avatarInitials: 'TE' },
];

export const HEADER_SELECT_CONTEXT_VALUE = SELECTED_CONTEXT_ITEMS[0];

export const HEADER_PRIMARY_ACTION: GbuHeaderPrimaryAction = {
  label: 'Primary',
  disabled: false,
  display: 'on',
};

/**
 * Secondary actions
 */
export type SECONDARY_ACTIONS = 'secondary_action_1' | 'secondary_action_2' | 'secondary_action_3';

export const HEADER_SECONDARY_ACTION: GbuHeaderSecondaryActions[] = [
  {
    id: 'secondary_action_1',
    label: 'Action',
    icon: 'oj-ux-ico-action',
    display: 'on',
  },
  {
    id: 'secondary_action_2',
    label: 'Disabled action',
    display: 'disabled',
  },
  {
    id: 'secondary_action_3',
    label: 'Action off',
    display: 'off',
  },
];

export const SUGGESTION_DP_CONFIGURATION = {
  pageId: 'pageId',
  key: 'firstName',
  suggestionAttributes: ['firstName', 'lastName'],
  fetchSize: 10,
  advancedFilters: [
    {
      id: `status|suggestion`,
      description: 'status',
      category: 'suggestion' as const,
      chips: [
        {
          count: 1,
          filter: 'status',
          label: 'Status',
          value: 'online',
        },
      ],
    },
  ] as Suggestion[],
} as GbuSmartFilterSearchSuggestionDataProviderOptions<Employee>;

/**
 * Sample definition fo a employee
 */
export const SUGGESTION_FILTERS: FilterChip[] = [
  {
    filter: 'keyword',
    label: 'Keyword - ma',
    value: 'ma',
    count: 0,
  },
  {
    filter: 'status',
    filterLabel: 'Status',
    label: 'Offline',
    value: 'offline',
    count: 21,
  },
];

export const SUGGESTIONS = [
  {
    id: '1',
    firstName: 'Mauro',
    lastName: 'Cohen',
  } as Employee,
];
