import { GbuChart, GbuChartItem } from '@gbu/rapid-components';
import type { FunctionalComponent } from 'preact';
import { keyAttributes } from './types';
import { useArrayDataProvider } from '@gbu/rapid-providers';
import type { ojChart } from 'ojs/ojchart';

/**
 * Props for the BarGraphComponentForInventoryLevelsKPI
 *
 * @param barGraphData The data needed to render the bar graph in the Inventory Levels KPI
 */
type ChartProps = {
  type: ojChart.ChartType;
  chartData: Array<unknown>;
  legend?: ojChart.Legend;
};
/**
 * Helper component to produce a chart component
 *
 * @param props The props used for properties of the chart
 * @returns ComponentChildren A chart component
 */
export const ChartComponentForKPI: FunctionalComponent<ChartProps> = (props) => {
  const data = useArrayDataProvider(props.chartData, keyAttributes);
  return (
    <GbuChart
      type={props.type}
      orientation={'vertical'}
      stack={'off'}
      data={data}
      animationOnDisplay={'auto'}
      hoverBehavior={'dim'}
      legend={{ ...props.legend }}
    >
      <template
        slot={'itemTemplate'}
        render={(item: { data: { value: number; group: string; series: string } }) => {
          const data = item.data;
          return <GbuChartItem value={data.value} groupId={[data.group]} seriesId={data.series} />;
        }}
      />
    </GbuChart>
  );
};
