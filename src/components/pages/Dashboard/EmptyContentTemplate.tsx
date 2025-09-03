import { GbuEmptyState } from '@gbu/rapid-components';
import type { KpiLayout } from '@gbu/rapid-pages';

/**
 * Gets the layout for the empty content KPI
 *
 * @returns KpiLayout[] The array of KPI layouts
 */
export function getEmptyContentKpiLayout(): Array<KpiLayout> {
  return [
    {
      title: 'Empty Content',
      content: (
        <GbuEmptyState
          primaryText={'Sorry, this content is currently unavailable.'}
          secondaryText={'Please try again later. If the issue persists, contact your help desk.'}
        />
      ),
    },
  ];
}
