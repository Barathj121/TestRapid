import type { Templates } from '@gbu/rapid-extensibility';
import { IntlNumberConverter } from 'ojs/ojconverter-number';
import { GbuRatingGauge, GbuStatusMeterGauge } from '@gbu/rapid-components';

const revenueConverter = new IntlNumberConverter({
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'symbol',
});

/**
 * Type for an employee row.
 */
type Row = { data: { id: string; FirstName: string; LastName: string; Revenue: number; Rating: number; TargetComplete: number } };

export const tableTemplates: Templates = {
  employeeRow: {
    allowedFields: ['GbuTable'],
    allowedSlots: ['rowTemplate'],
    /**
     * Render callback for the list view itemTemplate slot.
     *
     * @param row The item the list view is currently iterating over.
     * @param row.data The data node for the currently rendered item.
     * @param row.data.id The of the employee.
     * @param row.data.FirstName Employee first name.
     * @param row.data.LastName Employee last name.
     * @param row.data.Revenue Employee revenue.
     * @param row.data.Rating Employee rating.
     * @param row.data.TargetComplete Complete date.
     * @returns VNode The content to render.
     */
    render: (row: Row) => {
      return (
        <tr>
          <td>{row.data.id}</td>
          <td>{`${row.data.FirstName} ${row.data.LastName}`}</td>
          <td>{revenueConverter.format(row.data.Revenue)}</td>
          <td>
            <GbuRatingGauge value={row.data.Rating} readonly />
          </td>
          <td>
            <GbuStatusMeterGauge
              min={0}
              max={100}
              value={row.data.TargetComplete}
              thresholds={[{ max: 33 }, { max: 67 }, {}]}
              metricLabel={{
                position: 'insideIndicatorEdge',
                rendered: 'on',
              }}
              readonly
            />
          </td>
        </tr>
      );
    },
  },
};
