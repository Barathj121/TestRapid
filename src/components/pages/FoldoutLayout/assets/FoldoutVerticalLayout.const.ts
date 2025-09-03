import type { SpFoldoutPanelOverflowElementSettableProperties } from 'oj-sp/foldout-panel-overflow/foldout-panel-overflow';

export const organizationSecondaryActions: Required<SpFoldoutPanelOverflowElementSettableProperties['secondaryActions']> = [
  {
    id: 'rapid-foldout-vertical-organization-info',
    icon: 'oj-ux-ico-edit',
    display: 'on',
    label: 'Show Organization Details',
  },
];

export const activitySecondaryActions: Required<SpFoldoutPanelOverflowElementSettableProperties['secondaryActions']> = [
  {
    id: 'rapid-foldout-vertical-activity-info',
    icon: 'oj-ux-ico-edit',
    display: 'on',
    label: 'Show Activity Details',
  },
];
