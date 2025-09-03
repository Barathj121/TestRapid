import type { Templates } from '@gbu/rapid-extensibility';
import { GbuChartItem } from '@gbu/rapid-components';

/**
 * Template for employment bar chart items.
 */
export const barChartTemplates: Templates = {
  barChart: {
    /**
     * Simple callback for the bar chart template.
     *
     * @param item Chart item.
     * @param item.data The data node.
     * @param item.data.value The value of the item.
     * @param item.data.group The group.
     * @param item.data.series The series.
     * @returns the renderable template.
     */
    render: (item: { data: { value: number; group: (string | number)[]; series: string } }) => {
      return <GbuChartItem value={item.data.value} groupId={item.data.group} seriesId={item.data.series} />;
    },
  },
};
