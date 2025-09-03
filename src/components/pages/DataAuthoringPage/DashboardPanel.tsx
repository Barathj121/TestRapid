import type { FunctionalComponent } from 'preact';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { GbuDashboardPanel, GbuChart, GbuChartItem, GbuListView, GbuListItemLayout, GbuAvatar, GbuDataGrid } from '@gbu/rapid-components';
import { type ChartType, type OrientationType } from 'oj-sp/chart-configuration-panel/chart-configuration-panel-types';
import { useEffect, useMemo } from 'preact/hooks';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import { RowDataGridProvider } from 'ojs/ojrowdatagridprovider';
import type { Item } from 'ojs/ojdataprovider';
import type { DataDetails, gridDataType } from '../ConfigurationDrawer/assets/ConfigurationDrawer.const';
import type { ojChart } from 'ojs/ojchart';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import type { DataProvider } from 'ojs/ojdataprovider';
import { getLabel, getXAxisTitle, getYAxisTitle, processData } from './ChartUtil';

/**
 * Type for ContentInfo.data for charts
 */
export type PanelData = {
  viewType?: string;
  isCollection?: boolean;
  collectionType?: string;
  title?: string;
  chartType?: string;
  orientation?: OrientationType;
  renderLegend?: boolean;
  data?: never;

  stacked?: boolean;
  dataLabelPosition?: string;
  selectedValues?: unknown[];
  selectedCategory?: unknown;
  selectedColorBy?: unknown;
  selectedTargetValue?: unknown;
  selectedSize?: number;

  hiddenColumns?: Set<number>;
};

/**
 *  Dashboard panel for data authoring page.
 *
 *  @param props properties for DashboardPanel
 *  @returns JSX for the dashboard panel.
 */
export const DashboardPanel: FunctionalComponent<{
  panelData: PanelData;
  gridDataItems;
  chartData;
}> = (props) => {
  const { panelData, gridDataItems, chartData } = props;

  const dataProvider = useMutableArrayDataProvider<unknown, never>([], {
    keyAttributes: 'id',
  });

  const dataGridProvider = useMemo(() => {
    const arrayDataProvider = new ArrayDataProvider<string, DataDetails>(gridDataItems as gridDataType[]);
    const listDataProviderView = new ListDataProviderView<string, DataDetails, string, DataDetails>(arrayDataProvider);
    let columns: RowDataGridProvider.NestedHeader[];
    const dataGridProvider = new RowDataGridProvider<string | number, string, DataDetails>(listDataProviderView, {
      columns: {
        rowHeader: ['index'],
        /**
         * Item
         *
         * @param item DataGrid Item
         * @returns keys
         */
        databody: (item: Item<string, DataDetails>) => {
          const keys = Object.keys(item.data);
          keys.splice(keys.indexOf('index'), 1);
          columns = keys as RowDataGridProvider.NestedHeader[];
          return keys;
        },
      },
      columnHeaders: {
        /**
         * Adding column headers
         *
         * @returns column headers
         */
        column: () => columns.slice(),
      },
    });
    return dataGridProvider;
  }, [gridDataItems]);

  useEffect(() => {
    if (panelData.selectedValues) {
      dataProvider.data = processData(panelData, chartData);
    }
  }, [dataProvider, panelData, chartData]);

  let node = <></>;
  switch (panelData.collectionType) {
    case 'Table':
      node = (
        <GbuListView data={new ArrayDataProvider(panelData.data as unknown as [], { keyAttributes: 'id' })} class="oj-listview-item-padding-off">
          <template
            slot="itemTemplate"
            render={(item) => (
              <GbuListItemLayout>
                <span className="oj-typography-body-md oj-typography-body-md">{item.data.name}</span>
                <GbuAvatar slot={'leading'} size="xs" initials={item.data.initials} />
                <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                  {item.data.title}
                </span>
              </GbuListItemLayout>
            )}
          />
        </GbuListView>
      );
      break;
    case 'DataGrid':
      node = (
        <GbuDataGrid class="grid-view" data={dataGridProvider} hiddenColumns={panelData.hiddenColumns}>
          <template slot="cellTemplate" render={(cell) => cell.item.data.data} />
        </GbuDataGrid>
      );
      break;
    default:
      node = (
        <GbuChart
          animationOnDisplay={'auto'}
          animationOnDataChange={'auto'}
          hoverBehavior={'dim'}
          stack={panelData.stacked ? 'on' : 'off'}
          orientation={panelData.orientation}
          styleDefaults={{ dataLabelPosition: panelData.dataLabelPosition as ojChart.StyleDefaults['dataLabelPosition'] }}
          type={panelData.chartType as ChartType}
          legend={{ title: panelData.title, rendered: panelData.renderLegend ? 'on' : 'off', position: 'bottom' }}
          data={dataProvider as DataProvider<unknown, unknown>}
          xAxis={getXAxisTitle(panelData.chartType, panelData.selectedCategory, panelData.selectedValues)}
          yAxis={getYAxisTitle(panelData.chartType, panelData.selectedValues)}
        >
          <template
            slot="itemTemplate"
            render={(item) => {
              return (
                <GbuChartItem
                  value={item.data.value}
                  targetValue={item.data.targetValue}
                  groupId={[item.data.group]}
                  seriesId={item.data.series}
                  x={item.data.x}
                  y={item.data.y}
                  z={item.data.z}
                  label={getLabel(panelData.chartType, item)}
                />
              );
            }}
          />
        </GbuChart>
      );
      break;
  }
  return <GbuDashboardPanel panelTitle={panelData.title}>{node}</GbuDashboardPanel>;
};

export default DashboardPanel;
