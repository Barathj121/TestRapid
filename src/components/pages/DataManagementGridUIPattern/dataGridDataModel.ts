import { getValueByDotSyntaxString } from '@gbu/rapid-providers';

/**
 * Interface used to define the data type
 * used in the grid. Update or replace this
 * data type with the data you plan to use.
 */
export interface DataGridData {
  id: string;
  code: number;
  level: string;
  name: string;
  approvedBudget: string;
  approvedBudgetChanges: string;
  approvedContractChanges: string;
  baselineBudget: string;
  originalContract: string;
  potentialBudget: string;
  potentialBudgetChanges: string;
  potentialBudgetTransfers: string;

  children?: DataGridData[];
}

/**
 * Factory used to create a data projection
 * which prevents the need to inspect deep
 * object structures for the targeted value
 * while maintaining the referential integrity
 * of the original object.
 *
 * @param source The source data which contains a deeply nested object structure
 * @returns DataGridData
 */
export function dataGridDataProjection(source: Record<string, unknown>): DataGridData {
  return new Proxy(source, {
    /**
     * Trap for projected properties. This trap
     * inspects the property being read and returns
     * the deeply nested object value.
     *
     * @param target The source for the read
     * @param p The projected property being read.
     * @returns string | number
     */
    get(target: Record<string, unknown>, p: keyof DataGridData): string | number {
      let dotSyntaxString = '';
      switch (p) {
        case 'approvedBudget':
          dotSyntaxString = 'cost.approvedBudget';
          break;

        case 'approvedBudgetChanges':
          dotSyntaxString = 'cost.approvedBudgetChanges';
          break;

        case 'approvedContractChanges':
          dotSyntaxString = 'cost.approvedBudgetChanges';
          break;

        case 'baselineBudget':
          dotSyntaxString = 'cost.baselineBudget';
          break;

        case 'originalContract':
          dotSyntaxString = 'upstreamContractDetails.originalContract';
          break;

        case 'potentialBudget':
          dotSyntaxString = 'cost.potentialBudget';
          break;

        case 'potentialBudgetChanges':
          dotSyntaxString = 'cost.potentialBudgetChanges';
          break;

        case 'potentialBudgetTransfers':
          dotSyntaxString = 'cost.potentialBudgetTransfers';
          break;

        default:
          return target[p] as string | number;
      }
      return getValueByDotSyntaxString(dotSyntaxString, target) as string | number;
    },
  }) as unknown as DataGridData;
}
