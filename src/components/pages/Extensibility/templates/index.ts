import { listViewTemplates } from './listView/listView';
import type { Templates } from '@gbu/rapid-extensibility';
import { tableTemplates } from './table/table';
import { barChartTemplates } from './barChart/barChart';

export const templates: Templates = {
  ...listViewTemplates,
  ...tableTemplates,
  ...barChartTemplates,
};
