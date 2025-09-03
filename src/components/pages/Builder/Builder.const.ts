/**
 * Description
 * Constant variable for all diagram builder and canvas page Component
 *
 * @param {any} WF0 Json Data to render Diagram
 * @returns {any} Json Data to render Diagram
 */
import type { ValueLabelType } from './Builder.types';
import type { CustomIconAction } from 'oj-sp/internal-resources/components/collection-toolbars/collection-toolbars-types';
import type { DiagramBuilderData } from 'oj-sp/diagram-builder/diagram-builder-types';

export const NODE_SET: DiagramBuilderData[] = [
  {
    id: 'WF0',
    leadingVisual: { src: '', altText: '', background: 'pine', icon: 'oj-ux-ico-throw-event', shape: 'circle' },
    nodeText: 'Receives new card',
    nodeTitle: '(WF0) Event',
    paths: [{ id: 'L0', label: 'A really long label to test truncation', targetId: 'WF1', edge: 'start' }],
    position: { col: 0, row: 1 },
    inactive: false,
  },
  {
    id: 'WF1',
    leadingVisual: { src: '', altText: '', background: 'ocean', icon: '', shape: 'rectangle' },
    nodeText: 'Activated card',
    nodeTitle: '(WF1) Node Type',
    paths: [{ id: 'L1', targetId: 'WF2', edge: 'start' }],
    position: { col: 1, row: 1 },
    statusIcon: 'info',
    inactive: false,
  },
  {
    id: 'WF2',
    leadingVisual: { src: '', altText: '', background: 'rose', icon: 'oj-ux-ico-switch', shape: 'diamond' },
    nodeText: 'Data Switch',
    nodeTitle: '(WF2) Switch',
    paths: [
      { id: 'L2', label: 'A really long label to test truncation', targetId: 'WF3', edge: 'start' },
      { id: 'L5', targetId: 'WF5', edge: 'start' },
    ],
    position: { col: 2, row: 1 },
    statusIcon: 'alert',
    inactive: false,
  },
  {
    id: 'WF3',
    leadingVisual: { src: '', altText: '', background: 'sienna', icon: 'oj-ux-ico-call-module-function', shape: 'rectangle' },
    nodeText: 'An action that will call a module function',
    nodeTitle: '(WF3) Call Module Function',
    paths: [
      { id: 'L3', label: 'A really long label that is not truncated. A really long label that is not truncated', targetId: 'WF4', edge: 'start' },
    ],
    position: { col: 2, row: 0 },
    statusIcon: 'alert',
    inactive: false,
  },
  {
    id: 'WF4',
    leadingVisual: { src: '', altText: '', background: 'sienna', icon: 'oj-ux-ico-call-module-function', shape: 'rectangle' },
    nodeText: 'An action that will call a module function',
    nodeTitle: '(WF4) Call Module Function',
    paths: [{ id: 'L4', label: 'A really long label to test truncation', targetId: 'WF1', edge: 'start' }],
    position: { col: 1, row: 0 },
    statusIcon: 'alert',
    inactive: false,
  },
  {
    id: 'WF5',
    leadingVisual: { src: '', altText: '', background: 'pine', icon: 'oj-ux-ico-throw-event', shape: 'circle' },
    nodeText: 'Activated plastic card for customer use at stores',
    nodeTitle: '(WF5) Event',
    position: { col: 3, row: 1 },
    statusIcon: 'success',
    inactive: false,
  },
];

export const FUNCTION_ACTIONS: CustomIconAction[] = [
  {
    id: '1',
    label: 'Functional Action 1',
    display: 'on',
    icon: 'oj-ux-ico-text',
  },
  {
    id: '2',
    label: 'Functional Action 2',
    display: 'on',
    icon: 'oj-ux-ico-library-image',
  },
  {
    id: '3',
    label: 'Functional Action 3',
    display: 'on',
    icon: 'oj-ux-ico-button',
  },
  {
    id: '4',
    label: 'Functional Action 4',
    display: 'on',
    icon: 'oj-ux-ico-space-increase',
  },
  {
    id: '5',
    label: 'Functional Action 5',
    display: 'on',
    icon: 'oj-ux-ico-code',
  },
  {
    id: '6',
    label: 'Functional Action 6',
    display: 'on',
    icon: 'oj-ux-ico-linewidth-5',
  },
  {
    id: '7',
    label: 'Functional Action 7',
    display: 'on',
    icon: 'oj-ux-ico-link',
  },
  {
    id: '8',
    label: 'Functional Action 8',
    display: 'on',
    icon: 'oj-ux-ico-align-center',
  },
];

export const ZOOM_LEVEL_OPTION: ValueLabelType[] = [
  {
    value: '100',
    label: '100%',
  },
  {
    value: '90',
    label: '90%',
  },
  {
    value: '80',
    label: '80%',
  },
  {
    value: '70',
    label: '70%',
  },
  {
    value: '60',
    label: '60%',
  },
  {
    value: '50',
    label: '50%',
  },
  {
    value: '40',
    label: '40%',
  },
  {
    value: '30',
    label: '30%',
  },
  {
    value: '20',
    label: '20%',
  },
  {
    value: '10',
    label: '10%',
  },
];

export const LAYOUT_VIEW_OPTION: ValueLabelType[] = [
  {
    value: 'View1',
    label: 'View 1',
  },
  {
    value: 'View2',
    label: 'View 2',
  },
  {
    value: 'View3',
    label: 'View 3',
  },
];

export const DIAGRAM_NODE = [
  {
    id: '1',
    icon: 'oj-ux-ico-calendar',
    nodeName: 'Mail',
    background: 'teal',
  },
  {
    id: '2',
    icon: 'oj-ux-ico-timer-middle',
    nodeName: 'Timer',
    background: 'purple',
  },
  {
    id: '3',
    icon: 'oj-ux-ico-switch',
    nodeName: 'Data Switch',
    background: 'pink',
  },
  {
    id: '4',
    icon: 'oj-ux-ico-action',
    nodeName: 'Conditional',
    background: 'lilac',
  },
  {
    id: '5',
    icon: 'oj-ux-ico-flow-container',
    nodeName: 'Container',
    background: 'slate',
  },
];

export const TREE_DATA = [
  {
    title: 'Diagrams',
    id: 'diagrams',
    children: [
      {
        title: 'user-flows',
        id: 'User flows',
      },
      {
        title: 'admin-flows',
        id: 'Admin flows',
      },
      {
        title: 'create-new-flow',
        id: 'Create new flow',
      },
    ],
  },
  {
    title: 'Admin',
    id: 'admin',
    children: [
      {
        title: 'users',
        id: 'Users',
      },
      {
        title: 'roles',
        id: 'Roles',
      },
      {
        title: 'permissions',
        id: 'Permissions',
      },
      {
        title: 'settings',
        id: 'Settings',
      },
    ],
  },
  {
    title: 'Pages',
    id: 'pages',
    children: [
      {
        title: 'components',
        id: 'Components',
      },
      {
        title: 'page-templates',
        id: 'Page Templates',
      },
      {
        title: 'create-new-page',
        id: 'Create New Page',
      },
    ],
  },
];

export const PANEL_DATA = [
  {
    id: 'flows',
    label: 'Flows',
    icon: 'oj-ux-ico-folder',
  },
  {
    id: 'diagramNodes',
    label: 'Diagram Nodes',
    icon: 'oj-ux-ico-add-edit-page',
    notificationCount: 2,
  },
];
