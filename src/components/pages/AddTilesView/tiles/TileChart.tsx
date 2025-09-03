import type { FunctionalComponent } from 'preact';
import { GbuChart } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import type { FunctionProps } from '@gbu/rapid-models';
import './TileChart.css';

/**
 * Data Interface for Tile Chart
 */
export interface TileChartData {
  id: number;
  series: string;
  group: string;
  value: number;
}

/**
 *  Example Tile Content for the Dynamic Dashboard.
 *
 * @deprecated
 * @param props TileChartData
 *  @returns JSX for the sample tile.
 */
export const TileChart: FunctionalComponent<FunctionProps<TileChartData[]>> = (props) => {
  const provider = useMutableArrayDataProvider(props);
  return (
    <GbuChart type={'pie'} data={provider} class="pie-chart">
      <template
        slot="itemTemplate"
        render={(item) => <oj-chart-item value={item.data.value} groupId={item.data.group} seriesId={item.data.series} />}
      />
    </GbuChart>
  );
};
