import type { KpiLayout } from '@gbu/rapid-pages';
import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider } from '@gbu/rapid-providers';
import { keyAttributes, type GraphData } from './types';
import { GbuChart, GbuChartItem } from '@gbu/rapid-components';
import { ChartComponentForKPI } from './CommonComponent';

/**
 * Props for the BubbleCHartComponentForInventoryLevelsKPI
 *
 * @param bubbleChartData The data needed to render the bubble chart in the Inventory Levels KPI
 */
type ChartProps = {
  chartData: Array<GraphData>;
};

/**
 * Renders the bubble chart within the Inventory Levels KPI screen
 *
 * @param props props for the component
 * @returns A bubble chart component containing a bubble chart with the provided data
 */
const BubbleChartComponent: FunctionalComponent<ChartProps> = (props) => {
  const data = useArrayDataProvider(props.chartData, keyAttributes);
  return (
    <GbuChart type="bubble" data={data} hover-behavior="dim" legend={{ rendered: 'off' }}>
      <template
        slot={'itemTemplate'}
        render={(item) => {
          return <GbuChartItem x={item.data.x} y={item.data.y} z={item.data.z} groupId={[item.data.group]} seriesId={item.data.series} />;
        }}
      />
    </GbuChart>
  );
};

/**
 * Gets the layout for the inventory levels KPI
 *
 * @param graphData The data needed to render the bar graph in the inventory levels KPI
 * @param inventoryLineChartData The data needed to render the line chart in the inventory levels KPI
 * @param pieChartData The data needed to render the pie chart in the inventory levels KPI
 * @param bubbleChartData The data needed to render the bubble chart in the inventory levels KPI
 * @returns KpiLayout[] The array of KPI layouts
 */
export function getInventoryLevelsKpiLayout(
  graphData: Array<GraphData>,
  inventoryLineChartData: Array<GraphData>,
  pieChartData: Array<GraphData>,
  bubbleChartData: Array<GraphData>
): Array<KpiLayout> {
  return [
    {
      title: 'Projected Available Balance vs Safety Stock',
      content: <ChartComponentForKPI type={'bar'} chartData={graphData} legend={{ title: 'Products' }} />,
    },
    {
      title: 'Inventory Levels',
      content: <ChartComponentForKPI type={'pie'} chartData={pieChartData} legend={{ rendered: 'off' }} />,
    },
    {
      title: 'Inventory Levels per Month',
      content: <ChartComponentForKPI type={'line'} chartData={inventoryLineChartData} legend={{ title: 'Products', position: 'bottom' }} />,
    },
    {
      title: 'Inventory Table',
      content: <BubbleChartComponent chartData={bubbleChartData} />,
    },
  ];
}
