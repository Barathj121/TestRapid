import type { FunctionalComponent } from 'preact';
import type { DataProvider } from 'ojs/ojdataprovider';
import { GbuCollectionContainer, GbuTable } from '@gbu/rapid-components';
import type { KpiLayout } from '@gbu/rapid-pages';
import type { ChartData } from './types';
import { ChartComponentForKPI } from './CommonComponent';
import './SoftwareTemplate.css';

/**
 * Props for the CollectionContainerComponentForSofwareKPI
 *
 * @param tableData The data needed to render the table in the Software KPI
 */
type TableProps = {
  tableData: DataProvider<unknown, unknown>;
};

/**
 * Renders the table within the Software KPI screen
 *
 * @param props props for the component
 * @returns A collection container component containing a table with the provided data
 */
const CollectionContainerComponentForSofwareKPI: FunctionalComponent<TableProps> = (props) => {
  return (
    <GbuCollectionContainer
      data-testid="softwareSalesCollectionContainer"
      activeColumns={[
        {
          id: 'OrderNumber',
          headerText: 'Order Number',
        },
        {
          id: 'CustomerDetails-CustomerName',
          headerText: 'Customer Name',
        },
        {
          id: 'OrderDate',
          headerText: 'Order Date',
        },
        {
          id: 'TotalAmount',
          headerText: 'Total Amount',
        },
      ]}
      hiddenColumns={[
        {
          id: 'CustomerDetails-EmailAddress',
          headerText: 'Email Address',
        },
        {
          id: 'CustomerDetails-Phone',
          headerText: 'Phone',
        },
      ]}
      selector="none"
      onspAdd={() => console.log('onAdd triggered')}
      displayOptions={{ columns: 'off', add: 'on', delete: 'off', selector: 'off', export: 'off' }}
    >
      <GbuTable
        class="gbu-ace-demo-table software-table"
        data={props.tableData}
        columns={[
          {
            id: 'OrderNumber',
            headerText: 'Order Number',
            field: 'OrderNumber',
          },
          {
            id: 'CustomerDetails-CustomerName',
            headerText: 'Customer Name',
            field: 'CustomerDetails-CustomerName',
          },
          {
            id: 'OrderDate',
            headerText: 'Order Date',
            field: 'OrderDate',
          },
          {
            id: 'TotalAmount',
            headerText: 'Total Amount',
            field: 'TotalAmount',
          },
        ]}
        aria-label="Lines Table"
        scrollPolicy={'loadAll'}
      />
    </GbuCollectionContainer>
  );
};

/**
 * Gets the layout for the software KPI
 *
 * @param lineChartData The data needed to render the line chart in the Software KPI
 * @param pieChartData The data needed to render the pie chart in the Software KPI
 * @param tableData The data needed to render the table in the Software KPI
 * @returns KpiLayout[] The array of KPI layouts
 */
export function getSoftwareKpiLayout(
  lineChartData: Array<ChartData>,
  pieChartData: Array<ChartData>,
  tableData: DataProvider<unknown, unknown>
): Array<KpiLayout> {
  return [
    { title: 'Software Sales by Category', content: <CollectionContainerComponentForSofwareKPI tableData={tableData} /> },
    {
      title: 'Orders Year to Date',
      content: <ChartComponentForKPI type={'line'} chartData={lineChartData} legend={{ rendered: 'off' }} />,
    },
    {
      title: 'Top 5 Categories',
      content: <ChartComponentForKPI type={'pie'} chartData={pieChartData} legend={{ rendered: 'off' }} />,
    },
  ];
}
