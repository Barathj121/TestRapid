import type { GbuAdvancedCreateEditPageDisplayOptions, GbuAdvancedCreateEditPageSecondaryAction } from '@gbu/rapid-models';
import type { ojTable } from '@oracle/oraclejet/ojtable';

export const displayOptions: GbuAdvancedCreateEditPageDisplayOptions = {
  save: 'on',
  contextualInfoLabel: true,
  goToParent: true,
  next: 'on',
  bottomActions: 'on',
  responsivePadding: 'off',
  contextualInfoSticky: true,
};

export const secondaryActions: GbuAdvancedCreateEditPageSecondaryAction[] = [
  {
    id: 'secondary_action_1',
    label: 'Action 1',
    icon: 'oj-ux-ico-action',
    display: 'on',
  },
  {
    id: 'secondary_action_3',
    label: 'Action 2',
    display: 'disabled',
  },
  {
    id: 'secondary_action_4',
    label: 'Action 3',
    display: 'off',
  },
];

export const BADGE = {
  text: 'Warning',
  status: 'warning',
};

export const TABLE_COLUMNS: ojTable.Column<unknown, unknown>[] = [
  {
    headerText: 'Line Id',
    field: 'RequisitionLineId',
    template: 'purchaseLineIdTemplate',
  },
  {
    headerText: 'Price',
    field: 'Price',
    template: 'linePriceTemplate',
  },
  {
    headerText: 'Quantity',
    field: 'Quantity',
    template: 'lineQualityTemplate',
  },
  {
    headerText: 'Item Description',
    field: 'ItemDescription',
    template: 'descriptionTemplate',
  },
  {
    headerText: 'Action',
    template: 'actionTemplate',
    headerStyle: 'text-align: center;',
    width: '6.2rem',
    style: 'text-align: center; padding-top: 0px; padding-bottom: 0px;',
    sortable: 'disabled',
  },
];

/**
 * Model for the demo page
 */
export type DemoFormModel = {
  RequisitioningBU: string | undefined;
  PreparerId: number | undefined;
  ExternallyManagedFlag: boolean;
  ApprovedById: number | undefined;
  Description: string | undefined;
  RequisitioningBUId: number | undefined;
};

/**
 * Server response type
 */
export type ServerResponseData = {
  formData: DemoFormModel;
  detailData: [];
};
