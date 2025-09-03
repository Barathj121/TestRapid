import type { DataManagementGridColumn } from '../assets/gridColumns';

export const bottomDrawerDataGridColumns: DataManagementGridColumn<Record<string, unknown>>[] = [
  {
    label: '',
    width: `width: 50px;`,
    fieldName: '',
  },
  {
    label: 'Name',
    width: `width: 200px;`,
    fieldName: 'controlElementCategory.name',
  },
  {
    label: 'Control Account Code',
    width: `width: 200px;`,
    fieldName: 'controlAccountCode',
  },
  {
    label: 'Baseline Budget',
    width: `width: 200px;`,
    fieldName: 'details.baselineBudget',
  },
  {
    label: 'Approved Budget',
    width: `width: 200px;`,
    fieldName: 'details.approvedBudget',
  },
  {
    label: 'Control Budget',
    width: `width: 200px;`,
    fieldName: 'details.controlBudget',
  },
  {
    label: 'Estimate to Complete',
    width: `width: 200px;`,
    fieldName: 'details.estimateToComplete',
  },
  {
    label: 'Estimate at Completion',
    width: `width: 200px;`,
    fieldName: 'details.estimateAtCompletion',
  },
  {
    label: 'Previous EAC',
    width: `width: 200px;`,
    fieldName: 'details.previousEstimateAtCompletion',
  },
  {
    label: 'Baseline Budget Curve',
    width: `width: 200px;`,
    fieldName: 'distributionCurves.baselineBudgetCurveId',
  },
];
