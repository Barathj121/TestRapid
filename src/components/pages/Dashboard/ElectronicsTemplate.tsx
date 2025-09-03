import type { KpiLayout } from '@gbu/rapid-pages';
import type { SalesByRegion } from './types';
import { GbuTreemap, GbuTreemapNode } from '@gbu/rapid-components';
import { getColorValuesFromPalette } from 'ojs/ojpalette';
import { getColorValue } from 'ojs/ojpaletteutils';
import type { FunctionalComponent } from 'preact';
import { useArrayTreeDataProvider } from '@gbu/rapid-providers';

const maxIncome = 70000;
const minIncome = 35000;
const colors = getColorValuesFromPalette('viridis');
/**
 * Gets color for node color
 *
 * @param meanIncome meanIncome of the node
 * @returns string color
 */
const getColor = (meanIncome: number): string => {
  return getColorValue(colors, (meanIncome - minIncome) / (maxIncome - minIncome));
};
/**
 * Gets a short description to be shown on hover
 *
 * @param label label of the node
 * @param population population of the node
 * @param meanIncome meanIncome of the node
 * @returns string description
 */
const getShortDesc = (label: string, population: number, meanIncome: number): string => {
  return `&lt;b&gt;${label}&lt;/b&gt;&lt;br/&gt;Population: ${population}&lt;br/&gt;Income: ${meanIncome}`;
};

/**
 * Props for the TreemapComponentForElectronicsKPI
 *
 * @param treemapData The data needed to render the treemap in the Electronics KPI
 */
type TreemapProps = {
  treemapData: Array<SalesByRegion>;
};
/**
 * Renders the treemap within the Electronics KPI screen
 *
 * @param props props for the component
 * @returns A Treemap component containing nodes with the provided data
 */
const TreemapComponentForElectronicsKPI: FunctionalComponent<TreemapProps> = (props) => {
  const salesByRegionKey = {
    keyAttributes: 'label',
    childrenAttribute: 'nodes',
  };
  const salesByRegionData = useArrayTreeDataProvider(props.treemapData, salesByRegionKey);
  return (
    <GbuTreemap id="treemap1" animationOnDisplay="auto" animationOnDataChange="auto" colorLabel="Order" sizeLabel="Sales" data={salesByRegionData}>
      <template
        slot="nodeTemplate"
        render={(node) => (
          <GbuTreemapNode
            label={node.data.label}
            value={node.data.population}
            color={getColor(node.data.meanIncome)}
            shortDesc={getShortDesc(node.data.label, node.data.population, node.data.meanIncome)}
          />
        )}
      />
    </GbuTreemap>
  );
};
/**
 * Gets the layout for the electronics KPI
 *
 * @param salesByRegion The data needed to render the treemap in the Electronics KPII
 * @returns KpiLayout[] The array of KPI layouts
 */
export function getElectronicsKpiLayout(salesByRegion: Array<SalesByRegion>): Array<KpiLayout> {
  return [
    {
      title: 'Sales by Region',
      content: <TreemapComponentForElectronicsKPI treemapData={salesByRegion} />,
    },
  ];
}
