import type { GbuSmartFilterResultDataProviderOptions, GbuSmartFilterSearchPrimaryAction } from '@gbu/rapid-models';
import type { CompanyEmployee } from './SmartSearchFilter.typeDef';

export const SEARCH_FILTER_DISPLAY_OPTIONS = { goToParent: true, inFlowBack: false, contextualInfoLabel: true };
export const SMART_FILTER_TRANSLATIONS = {
  msgNoData: 'No Data',
};

export const RESULT_FETCH_SIZE = 25;
export const RESULT_DATA_OPTIONS: GbuSmartFilterResultDataProviderOptions<CompanyEmployee> = {
  key: 'id',
  fetchSize: RESULT_FETCH_SIZE,
  implicitSort: [],
  filterCriterion: [],
  offset: 0,
  mutableProvider: true,
};

export const SELECT_VIEW_CONTEXT_ITEMS = [
  {
    name: 'No Context',
    value: '',
  },
  {
    name: 'Table View',
    value: 'table',
  },
  {
    name: 'List View',
    value: 'list',
  },
];

export const SEARCH_FILTER_PRIMARY_ACTION: GbuSmartFilterSearchPrimaryAction = { label: 'Submit', display: 'on', disabled: true };
