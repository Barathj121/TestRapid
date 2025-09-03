import jsonGrossProfitData from './resources/gross-profit-data.json';
import jsonProfitData from './resources/profit-data.json';
import jsonRevenueData from './resources/revenue-data.json';
import jsonUnitsSoldData from './resources/units-sold-data.json';
import jsonSalesData from './resources/sales-data.json';
import { IntlNumberConverter } from 'ojs/ojconverter-number';
import { MeasurementDataType, NonMeasurementDataType } from 'oj-sp/chart-configuration-panel/chart-configuration-panel-types';

export const chartTypes = [
  { value: 'bar', label: 'Bar' },
  { value: 'pie', label: 'Pie' },
  { value: 'line', label: 'Line' },
  { value: 'area', label: 'Area' },
  { value: 'combo', label: 'Combo' },
];

export const values = [
  {
    key: 'revenue',
    label: 'Revenue',
    dataType: MeasurementDataType.Currency,
    options: [
      { label: 'Sum', value: 'sum' },
      { label: 'Minimum', value: 'minimum' },
      { label: 'Maximum', value: 'maximum' },
    ],
  },
  {
    key: 'sales',
    label: 'Sales',
    dataType: MeasurementDataType.Currency,
    options: [
      { label: 'Sum', value: 'sum' },
      { label: 'Minimum', value: 'minimum' },
      { label: 'Maximum', value: 'maximum' },
    ],
  },
  {
    key: 'unitsSold',
    label: 'Units Sold',
    dataType: MeasurementDataType.Number,
    options: [
      { label: 'Sum', value: 'sum' },
      { label: 'Average', value: 'average' },
      { label: 'Minimum', value: 'minimum' },
      { label: 'Maximum', value: 'maximum' },
    ],
  },
  {
    key: 'profit',
    label: 'Profit',
    dataType: MeasurementDataType.Percentage,
    options: [
      { label: 'Sum', value: 'sum' },
      { label: 'Average', value: 'average' },
    ],
  },
];

export const categories = [
  {
    key: 'orderDate',
    label: 'Order Date',
    dataType: NonMeasurementDataType.Date,
    options: [
      { label: 'Auto', value: 'auto' },
      { label: 'Year', value: 'year' },
      { label: 'Quarter', value: 'quarter' },
      { label: 'Month', value: 'month' },
      { label: 'Week', value: 'week' },
      { label: 'Day', value: 'day' },
      { label: 'Weekday', value: 'weekday' },
    ],
  },
  {
    key: 'productCategory',
    label: 'Product Category',
    dataType: NonMeasurementDataType.String,
  },
  {
    key: 'year',
    label: 'Year',
    dataType: NonMeasurementDataType.Date,
  },
  {
    key: 'month',
    label: 'Month',
    dataType: NonMeasurementDataType.Date,
  },
  {
    key: 'quarter',
    label: 'Quarter',
    dataType: NonMeasurementDataType.String,
  },
];

export const dataLabelPositionOptions = [
  {
    value: 'auto',
    label: 'Auto',
    supportedTypes: [{ types: ['area', 'bubble', 'combo', 'line', 'bar', 'pie'], value: 'auto' }],
  },
  {
    value: 'center',
    label: 'Center',
    supportedTypes: [{ types: ['area', 'bubble', 'combo', 'line', 'bar', 'pie'], value: 'center' }],
  },
  {
    value: 'above',
    label: 'Above',
    supportedTypes: [
      { types: ['area', 'bubble', 'combo', 'line'], value: 'aboveMarker' },
      { types: ['bar'], value: 'outsideBarEdge' },
    ],
  },
  {
    value: 'below',
    label: 'Below',
    supportedTypes: [
      { types: ['area', 'bubble', 'combo', 'line'], value: 'belowMarker' },
      { types: ['combo[bar]'], value: 'insideBarEdge' },
    ],
  },
  {
    value: 'before',
    label: 'Before',
    supportedTypes: [
      { types: ['area', 'bubble', 'combo', 'line'], value: 'beforeMarker' },
      { types: ['bar'], value: 'insideBarEdge' },
    ],
  },
  {
    value: 'after',
    label: 'After',
    supportedTypes: [
      { types: ['area', 'bubble', 'combo', 'line'], value: 'afterMarker' },
      { types: ['combo[bar]'], value: 'outsideBarEdge' },
    ],
  },
  {
    value: 'none',
    label: 'None',
    supportedTypes: [{ types: ['area', 'bubble', 'combo', 'line', 'bar', 'pie'], value: 'none' }],
  },
  {
    value: 'outside',
    label: 'Outside',
    supportedTypes: [{ types: ['pie'], value: 'outsideSlice' }],
  },
];

const jsonTestChartData = [...jsonGrossProfitData, ...jsonProfitData, ...jsonRevenueData, ...jsonUnitsSoldData, ...jsonSalesData];

/**
 * capitalizeFirstLetter
 *
 * @param str input
 * @returns capitalized first letter string
 */
export function capitalizeFirstLetter(str): string {
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * splitCamelcase
 *
 * @param camelCaseString input string
 * @returns camel case string
 */
export function splitCamelcase(camelCaseString): string {
  return (
    camelCaseString &&
    camelCaseString.length > 0 &&
    camelCaseString.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => {
      return str.toUpperCase();
    })
  );
}

/**
 * aggregateData
 *
 * @param data input data
 * @param groupByFields group by fileds
 * @param operator operator
 * @param fieldForOperation field for operation
 * @returns data array
 */
export function aggregateData(data, groupByFields, operator = 'sum', fieldForOperation = 'value'): unknown[] {
  if (data && data.length > 0 && groupByFields.length > 0) {
    // Create an object to hold the aggregated result for each group
    const grouped = {};

    data.forEach((item) => {
      // Create a unique key based on the groupByFields
      const key = groupByFields.map((field) => item[field]).join('_');

      // Initialize the group if it doesn't exist
      if (!grouped[key]) {
        const group = {};
        groupByFields.forEach((field) => {
          group[field] = item[field];
        });
        group['values'] = [item[fieldForOperation]]; // Store all values in an array
        grouped[key] = group;
      } else {
        // Update the existing group by adding the value to the values array
        grouped[key].values.push(item[fieldForOperation]);
      }
    });

    // Perform the operation on each group
    for (const key in grouped) {
      const group = grouped[key];
      switch (operator) {
        case 'sum':
          group[fieldForOperation] = group.values.reduce((acc, curr) => acc + curr, 0);
          break;
        case 'minimum':
          group[fieldForOperation] = Math.min(...group.values);
          break;
        case 'maximum':
          group[fieldForOperation] = Math.max(...group.values);
          break;
        case 'average':
          group[fieldForOperation] = group.values.reduce((acc, curr) => acc + curr, 0) / group.values.length;
          break;
        default:
          throw new Error(`Invalid operator: ${operator}`);
      }
      delete group.values; // Remove the 'values' array after calculation
    }

    const result = Object.values(grouped);

    return result;
  }

  return data;
}

/**
 * formatOrderDateOnOptions
 *
 * @param data input
 * @param selectedChip selecgted chip
 * @param fieldToPopulate field to populate
 * @returns formatted data
 */
export function formatOrderDateOnOptions(
  data,
  selectedChip,
  fieldToPopulate = 'orderDate'
): {
  keyMetrics: string;
  country: string;
  productCategory: string;
  year: number;
  quarter: string;
  month: string;
  orderDate: string;
  value: number;
  targetValue: number;
}[] {
  let updatedData = data;
  if (selectedChip && selectedChip.key == 'orderDate' && selectedChip.value) {
    switch (selectedChip.value) {
      case 'auto':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: item.orderDate }));
        break;
      case 'year':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: new Date(item.orderDate).getFullYear() }));
        break;
      case 'quarter':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: `Q${Math.floor(new Date(item.orderDate).getMonth() / 3) + 1}` }));
        break;
      case 'month':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: new Date(item.orderDate).toLocaleString('default', { month: 'long' }) }));
        break;
      case 'week':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: `Week ${String(Math.ceil(new Date().getDate() / 7)).padStart(2, '0')}` }));
        break;
      case 'day':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: new Date(item.orderDate).getDate() }));
        break;
      case 'weekday':
        updatedData = data.map((item) => ({ ...item, [fieldToPopulate]: new Date(item.orderDate).toLocaleString('en-US', { weekday: 'long' }) }));
        break;
    }
  }
  return updatedData;
}

/**
 * validateChartData
 *
 * @param chartType chart type
 * @param selectedValues selected values
 * @param selectedCategory selected category
 * @returns is data valid
 */
export function validateChartData(chartType, selectedValues, selectedCategory): boolean {
  let isValid = false;
  if ((selectedCategory || ['pie', 'funnel'].includes(chartType)) && selectedValues.length > 0) {
    isValid = true;
  }

  return isValid;
}

/**
 * isCategoryAndColorBySame
 *
 * @param selectedCategory selecgted category
 * @param selectedColorBy selected color by
 * @returns isCategoryAndColorBySame is category and color by same
 */
export function isCategoryAndColorBySame(selectedCategory, selectedColorBy): boolean {
  let isEqual = false;
  if (
    selectedCategory &&
    selectedColorBy &&
    ((selectedCategory.key == selectedColorBy.key && (selectedCategory.key && selectedColorBy.key) != 'orderDate') ||
      (selectedCategory.key == 'orderDate' && selectedColorBy.key == 'orderDate' && selectedCategory.value == selectedColorBy.value))
  ) {
    isEqual = true;
  }
  return isEqual;
}

/**
 * transformData
 *
 * @param selectedValues selectedValues
 * @param selectedCategory selectedCategory
 * @param selectedColorBy selectedColorBy
 * @param formattedData formattedData
 * @param fieldForOperation fieldForOperation
 * @param isChartCompatibleResult isChartCompatibleResult
 * @returns data array
 */
export function transformData(
  selectedValues,
  selectedCategory,
  selectedColorBy,
  formattedData = jsonTestChartData,
  fieldForOperation = 'value',
  isChartCompatibleResult = true
): object[] {
  const metricsKey = 'keyMetrics';
  let category = selectedCategory && selectedCategory.key;
  let colorBy = selectedColorBy && selectedColorBy.key;

  if (category == 'orderDate') {
    category = `category_${category}_option`;
    formattedData = formatOrderDateOnOptions(formattedData, selectedCategory, category);
  }
  if (colorBy == 'orderDate') {
    colorBy = `colorBy_${colorBy}_option`;
    formattedData = formatOrderDateOnOptions(formattedData, selectedColorBy, colorBy);
  }

  const groupByFields = [metricsKey, category, colorBy].filter((groupField) => groupField);

  const result = [];
  selectedValues.forEach((metrics) => {
    const operation = metrics.value;
    const metricsKeyWord = splitCamelcase(metrics.key);
    const metricsData = formattedData.filter((data) => data.keyMetrics == metricsKeyWord);
    const metricsResult = aggregateData(metricsData, groupByFields, operation, fieldForOperation);
    result.push(metricsResult as never);
  });

  const selectedValuesCount = selectedValues.length;

  const chartCompatibleResult = result.flat().map((item) => {
    const chartItem = {};
    chartItem['series'] = colorBy ? (selectedValuesCount == 1 ? item[colorBy] : `${item['keyMetrics']}, ${item[colorBy]}`) : item['keyMetrics'];
    chartItem['group'] = item[category];
    chartItem['value'] = item['value'];
    chartItem['targetValue'] = item['targetValue'];
    return chartItem;
  });

  return isChartCompatibleResult ? chartCompatibleResult : result.flat();
}

/**
 * processData
 *
 * @param panelData panel data
 * @param chartData chartData
 * @returns processed data
 */
export function processData(panelData, chartData?): object[] {
  const { chartType, selectedValues, selectedCategory, selectedSize, selectedTargetValue } = panelData;
  let updatedData;
  if (validateChartData(chartType, selectedValues, selectedCategory)) {
    const selectedColorBy = isCategoryAndColorBySame(selectedCategory, panelData.selectedColorBy) ? null : panelData.selectedColorBy;
    switch (chartType) {
      case 'area':
        updatedData = transformData(selectedValues, selectedCategory, selectedColorBy, chartData);
        break;
      case 'line':
        updatedData = transformData(selectedValues, selectedCategory, selectedColorBy, chartData);
        break;
      case 'bar':
        updatedData = transformData(selectedValues, selectedCategory, selectedColorBy, chartData);
        break;
      case 'combo':
        updatedData = transformData(selectedValues, selectedCategory, selectedColorBy, chartData);
        break;
      case 'pie': {
        const pieChartData = transformData(selectedValues, null, selectedColorBy, chartData);
        const totalValue = pieChartData.reduce((total, currentItem) => total + currentItem['value'], 0);
        updatedData = pieChartData.map((item) => Object.assign(item, { group: 'Group' }, { percent: (item['value'] / totalValue) * 100 }));
        break;
      }
      case 'funnel': {
        const funnelChartData = transformData(selectedValues, null, selectedColorBy).map(
          (item) => Object.assign(item, { group: 'Group' }),
          chartData
        );
        updatedData = funnelChartData;
        if (selectedTargetValue) {
          const groupedTargetValues = transformData([selectedTargetValue], null, selectedColorBy, chartData, 'targetValue');
          updatedData = funnelChartData.map((item) => {
            const targetItems = groupedTargetValues.filter((target) => target['series'] == item['series']);
            if (targetItems.length > 0) {
              item['targetValue'] = targetItems[0]['targetValue'];
            } else {
              item['targetValue'] = item['value'];
            }
            return item;
          });
        }
        break;
      }

      case 'bubble': {
        const xData = transformData([selectedValues[0]], selectedCategory, selectedColorBy, chartData, 'value', false);
        const yData = selectedValues[1] && transformData([selectedValues[1]], selectedCategory, selectedColorBy, chartData, 'value', false);
        const zData = selectedSize && transformData([selectedSize], selectedCategory, selectedColorBy, chartData, 'value', false);

        const categoryKey = selectedCategory && selectedCategory['key'];
        const colorByKey = selectedColorBy && selectedColorBy['key'];

        const bubbleChartData = xData.map((item) => {
          item['group'] = item[categoryKey];
          item['series'] = colorByKey ? item[colorByKey] : 'Series';
          item['x'] = item['value'];
          item['y'] = yData && getTargetValue(yData, item, categoryKey, colorByKey);
          item['z'] = zData && getTargetValue(zData, item, categoryKey, colorByKey);
          return item;
        });

        updatedData = bubbleChartData;
        break;
      }
    }
  } else {
    updatedData = [];
  }
  return updatedData;
}

const percentConverter = new IntlNumberConverter({ style: 'percent', maximumFractionDigits: 2 });
const decimalConverter = new IntlNumberConverter({ style: 'decimal', decimalFormat: 'short', maximumFractionDigits: 3 });

/**
 * getLabel
 *
 * @param chartType chart type
 * @param item item
 * @returns label string
 */
export function getLabel(chartType, item): string {
  if (chartType == 'pie') {
    return percentConverter.format(item.data.value / 100);
  }

  return decimalConverter.format(item.data.value);
}

/**
 * getXAxisTitle
 *
 * @param chartType chart type
 * @param selectedCategory selectedCategory
 * @param selectedValues selectedValues
 * @returns X axis title
 */
export function getXAxisTitle(chartType, selectedCategory, selectedValues): object {
  if (chartType == 'bubble') {
    return {
      title: (selectedValues && selectedValues.length > 0 && selectedValues[0].key && splitCamelcase(selectedValues[0].key)) ?? '',
    };
  }
  return {
    title: (selectedCategory && selectedCategory.key && splitCamelcase(selectedCategory.key)) ?? '',
  };
}

/**
 * getYAxisTitle
 *
 * @param chartType chartType
 * @param selectedValues selectedValues
 * @returns Y axis title
 */
export function getYAxisTitle(chartType, selectedValues): object {
  if (chartType == 'bubble') {
    return {
      title: (selectedValues && selectedValues.length == 2 && selectedValues[1].key && splitCamelcase(selectedValues[1].key)) ?? '',
    };
  }
  return {
    title: (selectedValues && selectedValues.length > 0 && selectedValues.map((item) => splitCamelcase(item.key)).join(', ')) ?? '',
  };
}

/**
 * getTargetValue
 *
 * @param data data
 * @param item item
 * @param categoryKey categoryKey
 * @param colorByKey colorByKey
 * @returns target value
 */
export function getTargetValue(data, item, categoryKey, colorByKey): never {
  const filteredItems = data.filter(
    (target) => target[categoryKey] === item[categoryKey] && (colorByKey ? target[colorByKey] === item[colorByKey] : true)
  );
  return (filteredItems.length > 0 ? filteredItems[0].value : undefined) as never;
}

/**
 * getColumnsData
 *
 * @returns columns data array
 */
export function getColumnsData(): object[] {
  const columnsData = [
    'index',
    'firstName',
    'lastName',
    'balance',
    'registered',
    'totalAmountOrdered',
    'lastOrder',
    'company',
    'shortName',
    'phone',
    'address',
    'city',
    'state',
    'zip',
    'countryOrigin',
    'gender',
    'age',
    'birthdate',
    'isActive',
    'height',
    'weight',
    'eyeColor',
    'hairColor',
    'latitude',
    'longitude',
  ].map((column) => {
    return {
      id: column,
      label: column.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => {
        return str.toUpperCase();
      }),
      hidden: false,
    };
  });

  return columnsData;
}
