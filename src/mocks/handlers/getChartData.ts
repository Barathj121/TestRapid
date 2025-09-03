import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

/**
 * Type for the chart data
 */
type ChartData = {
  id: number;
  series: string;
  group?: string;
  value: number;
  quarter?: string;
};

const testChartData: Record<string, ChartData[]> = {
  chart1: [
    {
      id: 1,
      series: 'First Half',
      group: 'Dec 1',
      value: 61,
    },
    {
      id: 1.5,
      series: 'Second Half',
      group: 'Dec 1',
      value: 8,
    },
    {
      id: 2,
      series: 'First Half',
      group: 'Dec 2',
      value: 10,
    },
    {
      id: 2.5,
      series: 'Second Half',
      group: 'Dec 2',
      value: 38,
    },
    {
      id: 3,
      series: 'First Half',
      group: 'Dec 3',
      value: 71,
    },
    {
      id: 3.5,
      series: 'Second Half',
      group: 'Dec 3',
      value: 3,
    },
    {
      id: 4,
      series: 'First Half',
      group: 'Dec 4',
      value: 22,
    },
    {
      id: 4.5,
      series: 'Second Half',
      group: 'Dec 4',
      value: 6,
    },
    {
      id: 5,
      series: 'First Half',
      group: 'Dec 5',
      value: 76,
    },
    {
      id: 5.5,
      series: 'Second Half',
      group: 'Dec 5',
      value: 52,
    },
    {
      id: 6,
      series: 'First Half',
      group: 'Dec 6',
      value: 78,
    },
    {
      id: 6.5,
      series: 'Second Half',
      group: 'Dec 6',
      value: 45,
    },
    {
      id: 7,
      series: 'First Half',
      group: 'Dec 7',
      value: 37,
    },
    {
      id: 7.5,
      series: 'Second Half',
      group: 'Dec 7',
      value: 19,
    },
    {
      id: 8,
      series: 'First Half',
      group: 'Dec 8',
      value: 17,
    },
    {
      id: 8.5,
      series: 'Second Half',
      group: 'Dec 8',
      value: 98,
    },
    {
      id: 9,
      series: 'First Half',
      group: 'Dec 9',
      value: 90,
    },
    {
      id: 9.5,
      series: 'Second Half',
      group: 'Dec 9',
      value: 53,
    },
    {
      id: 10,
      series: 'First Half',
      group: 'Dec 10',
      value: 10,
    },
    {
      id: 10.5,
      series: 'Second Half',
      group: 'Dec 10',
      value: 42,
    },
  ],
  chart2: [
    {
      id: 1,
      series: 'Major',
      quarter: 'Jan',
      value: 8,
    },
    {
      id: 1.5,
      series: 'Minor',
      quarter: 'Jan',
      value: 9,
    },
    {
      id: 2,
      series: 'Major',
      quarter: 'Feb',
      value: 9,
    },
    {
      id: 2.5,
      series: 'Minor',
      quarter: 'Feb',
      value: 8,
    },
    {
      id: 3,
      series: 'Major',
      quarter: 'Mar',
      value: 8,
    },
    {
      id: 3.5,
      series: 'Minor',
      quarter: 'Mar',
      value: 10,
    },
    {
      id: 4,
      series: 'Major',
      quarter: 'Apr',
      value: 3,
    },
    {
      id: 4.5,
      series: 'Minor',
      quarter: 'Apr',
      value: 13,
    },
    {
      id: 5,
      series: 'Major',
      quarter: 'May',
      value: 19,
    },
    {
      id: 5.5,
      series: 'Minor',
      quarter: 'May',
      value: 6,
    },
    {
      id: 6,
      series: 'Major',
      quarter: 'Jun',
      value: 13,
    },
    {
      id: 6.5,
      series: 'Minor',
      quarter: 'Jun',
      value: 13,
    },
    {
      id: 7,
      series: 'Major',
      quarter: 'Jul',
      value: 19,
    },
    {
      id: 7.5,
      series: 'Minor',
      quarter: 'Jul',
      value: 5,
    },
    {
      id: 8,
      series: 'Major',
      quarter: 'Aug',
      value: 11,
    },
    {
      id: 8.5,
      series: 'Minor',
      quarter: 'Aug',
      value: 9,
    },
    {
      id: 9,
      series: 'Major',
      quarter: 'Sep',
      value: 12,
    },
    {
      id: 9.5,
      series: 'Minor',
      quarter: 'Sep',
      value: 6,
    },
    {
      id: 10,
      series: 'Major',
      quarter: 'Oct',
      value: 9,
    },
    {
      id: 10.5,
      series: 'Minor',
      quarter: 'Oct',
      value: 9,
    },
  ],
  chart3: [
    {
      id: 0,
      series: 'Junior',
      group: 'Employees',
      value: 51,
    },
    {
      id: 1,
      series: 'Senior',
      group: 'Employees',
      value: 20,
    },
    {
      id: 2,
      series: 'Manager',
      group: 'Employees',
      value: 19,
    },
  ],
  chart4: [
    {
      id: 0,
      series: 'Active',
      group: 'Employees',
      value: 52,
    },
    {
      id: 1,
      series: 'On-Leave',
      group: 'Employees',
      value: 40,
    },
  ],
};

/**
 * Handler for charts
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getChartData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(testChartData));
