import type { GbuHeaderContextualInfo, GbuHeaderDisplayOptions, GbuHeaderPrimaryAction } from '@gbu/rapid-models';

export const CONTEXTUAL_INFO: GbuHeaderContextualInfo[] = [
  { label: 'Business Unit', value: 'Vision Operations' },
  { label: 'Preparer Id', value: '100.100.004.256.766' },
  { label: 'Requisitioning BUId', value: '204' },
  { label: 'Status', value: 'In Process' },
];

export const DISPLAY_OPTIONS: GbuHeaderDisplayOptions = {
  contextualInfoLabel: true,
  goToParent: false,
};

export const PRIMARY_ACTION: GbuHeaderPrimaryAction = {
  label: 'Primary',
  disabled: false,
  display: 'on',
};

export const SWITCHER_DATA = [
  { value: 'wearables', label: 'Wearables', displayLabel: 'Wearables' },
  { value: 'smartWatches', label: 'Smart Watches', displayLabel: 'Smart Watches' },
  { value: 'audio', label: 'Audio', displayLabel: 'Audio' },
];
