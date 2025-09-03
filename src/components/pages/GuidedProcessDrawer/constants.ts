import { StepDisplay, StepStatus, StepType } from 'oj-sp/guided-process-drawer-template/guided-process-drawer-template-types';

export const initialState = [
  {
    id: 'step1',
    title: 'Field Selection',
    display: StepDisplay.On,
    status: StepStatus.None,
    type: StepType.Optional,
  },
  {
    id: 'step2',
    title: 'Work Details',
    display: StepDisplay.Disabled,
    status: StepStatus.None,
    type: StepType.Required,
  },
  {
    id: 'step3',
    title: 'Job Details',
    display: StepDisplay.Disabled,
    status: StepStatus.None,
    type: StepType.Required,
  },
  {
    id: 'step4-1',
    title: 'Salary',
    display: StepDisplay.Disabled,
    status: StepStatus.None,
    type: StepType.Required,
  },
  {
    id: 'step4-2',
    title: 'Bonus',
    display: StepDisplay.Off,
    status: StepStatus.None,
    type: StepType.Required,
  },
  {
    id: 'review-step',
    title: 'Review',
    display: StepDisplay.Disabled,
    status: StepStatus.None,
    type: StepType.Optional,
  },
];

export const FIELD_TYPE = [
  {
    value: 'text',
    label: 'Text',
  },
  {
    value: 'amount',
    label: 'Amount',
  },
];

export const FIELD_DISPLAY = [
  {
    value: 'initial',
    label: 'Initial invoice',
  },
  {
    value: 'progress',
    label: 'Progress invoice',
  },
  {
    value: 'final',
    label: 'Final invoice',
  },
];

export const CURRENCY = [
  {
    value: 'usd',
    label: 'USD',
  },
  {
    value: 'cad',
    label: 'CAD',
  },
];

export const OPTIONS = [
  {
    value: 'option1',
    label: 'Option 1',
  },
  {
    value: 'option2',
    label: 'Option 2',
  },
];

export const COMPENSATION = [
  {
    value: 'salary',
    label: 'Salary',
  },
  {
    value: 'bonus',
    label: 'Bonus',
  },
];
