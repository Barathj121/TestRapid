import type { Sources } from '@gbu/rapid-extensibility';
import { searchSources } from './search/search';
import { listViewSources } from './listView/listView';
import { tableSources } from './table/employeeData';
import { barChartSources } from './barChart/barChartData';

export const sources: Sources = {
  ...searchSources,
  ...listViewSources,
  ...tableSources,
  ...barChartSources,
};
