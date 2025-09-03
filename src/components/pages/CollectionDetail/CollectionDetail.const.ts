import { DisplayType } from 'oj-sp/common/action';

export const CD_PRIMARY_ACTION = [
  {
    id: 'create',
    label: 'Create',
    icon: 'oj-ux-ico-plus',
    display: DisplayType.ON,
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'oj-ux-ico-trash',
    display: DisplayType.ON,
  },
];

export const CD_SECONDARY_ACTION = [
  {
    id: 'secondary_action_1',
    label: 'Button',
    display: DisplayType.ON,
  },
  {
    id: 'secondary_action_2',
    label: 'Action 2',
    display: DisplayType.ON,
  },
  {
    id: 'secondary_action_3',
    label: 'Action 3',
    display: DisplayType.DISABLED,
  },
  {
    id: 'secondary_action_4',
    label: 'Action 4',
    display: DisplayType.ON,
  },
];
