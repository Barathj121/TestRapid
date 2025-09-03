import type { FunctionalComponent } from 'preact';
import type { KpiLayout } from '@gbu/rapid-pages';
import type { DataProvider } from 'ojs/ojdataprovider';
import 'oj-sp/list-item-template/loader';
import { GbuListView } from '@gbu/rapid-components';
import { BadgePosition } from 'oj-sp/common/badge';
import { ChartComponentForKPI } from './CommonComponent';

/**
 * Props for the ListviewComponentForTransportationKPI
 *
 * @param listData The data needed to render the bar graph in the Transportation KPI
 */
type ListviewProps = {
  listData: DataProvider<unknown, unknown>;
};

/**
 * Date formatter
 *
 * @param dateInput The date input to return the formatted date
 * @returns formatted date string
 */
const getFormattedDate = (dateInput): string => {
  const date: Date = new Date(dateInput);
  return `${date.getMonth()}/${date.getDate()}/${date.getFullYear()}`;
};

/**
 * Amount formatter
 *
 * @param amountInput The amount input to return the formatted amount
 * @returns formatted amount string
 */
const getFormattedAmount = (amountInput): string => {
  const formatter = new Intl.NumberFormat('en-US');
  const formattedNumber = formatter.format(amountInput);
  return `${formattedNumber}`;
};

/**
 * Renders the listview within the Transportation KPI screen
 *
 * @param props props for the component
 * @returns A Listview component containing nodes with the provided data
 */
const ListviewComponentForTransportationKPI: FunctionalComponent<ListviewProps> = (props) => (
  <GbuListView data={props.listData} class="oj-listview-item-padding-off" data-testid="transportationListView">
    <template
      slot="itemTemplate"
      render={(item) => (
        <oj-sp-list-item-template
          displayOptions={{ columnLayout: 'three-split3-3-6' }}
          badge={{ text: item.data.OrderStatus, position: BadgePosition.leading }}
          primaryAction={{ display: 'off' }}
          columns={[
            {
              primaryText: item.data.OrderNumber,
              secondaryText: getFormattedDate(item.data.OrderDate),
              tertiaryText: getFormattedAmount(item.data.TotalAmount),
            },
            {
              primaryText: item.data['CustomerDetails-CustomerName'],
              tertiaryText: item.data['CustomerDetails-EmailAddress'],
            },
            {
              primaryText: item.data['CustomerDetails-Phone'],
            },
          ]}
        />
      )}
    />
  </GbuListView>
);

/**
 * Gets the layout for the transportation KPI
 *
 * @param listData The data needed to render the list view in the transportation KPI
 * @param pieChartData The data needed to render the pie chart in the transportation KPI
 * @returns KpiLayout[] The array of KPI layouts
 */
export function getTransportationKpiLayout(listData, pieChartData): Array<KpiLayout> {
  return [
    {
      title: 'Purchase Requisition List',
      content: <ListviewComponentForTransportationKPI listData={listData} />,
    },
    {
      title: 'Product Categories',
      content: <ChartComponentForKPI type={'pie'} chartData={pieChartData} legend={{ title: 'Products', position: 'bottom' }} />,
    },
  ];
}
