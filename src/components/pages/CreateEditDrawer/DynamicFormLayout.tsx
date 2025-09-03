import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider } from '@gbu/rapid-providers';
import { GbuFormLayout, GbuInputDate, GbuInputText, GbuLabel, GbuOption, GbuRadioset, GbuSelectSingle, GbuTextArea } from '@gbu/rapid-components';
import type { DyanmicFormLayoutData } from './CreateEditDrawer';
/**
 * Props for DynamicFormLayout
 */
export interface DynamicFormLayoutProps {
  formData: DyanmicFormLayoutData;
}

/**
 *  Example Create Edit Drawer page - DynamicFormLayout for RAPID applications.
 *
 *  @param props Props for the component
 *  @returns JSX for the Create Edit Drawer - DynamicFormLayout Drawer.
 */
export const DynamicFormLayout: FunctionalComponent<DynamicFormLayoutProps> = (props: DynamicFormLayoutProps) => {
  const { formData } = props;
  const dataKey = { keyAttributes: 'value' };
  const statusData = [
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
  ];
  const statusDP = useArrayDataProvider(statusData, dataKey);

  return (
    <>
      <GbuLabel class="oj-typography-heading-xs oj-sm-margin-4x-bottom">Work details</GbuLabel>
      <GbuFormLayout id="dynamicFormLayout" class="oj-formlayout-full-width">
        <GbuInputText
          class="oj-sm-margin-1x-top"
          labelHint="Requisitioning BU"
          data-testid="requisitioningBU"
          value={formData.requisitioningBU}
          labelEdge="inside"
        />
        <GbuInputText class="oj-sm-margin-1x-top" labelHint="PrepareId" data-testid="prepareId" value={formData.prepareId} labelEdge="inside" />
        <GbuInputText class="oj-sm-margin-1x-top" labelHint="ApprovedById" data-testid="approvedById" value="" labelEdge="inside" />
        <GbuRadioset class="oj-sm-margin-1x-top" value={formData.currency} labelHint="Currency">
          <GbuOption value={'usd'}>USD</GbuOption>
          <GbuOption value={'cad'}>CAD</GbuOption>
        </GbuRadioset>
        <GbuTextArea
          class="oj-sm-margin-1x-top"
          labelEdge="inside"
          labelHint="Description"
          data-testid="description"
          rows={4}
          value={formData.description}
        />
        <GbuSelectSingle
          class="oj-sm-margin-2x-top"
          labelHint="Status"
          value={formData.status}
          data-testid="status"
          data={statusDP}
          label-edge="inside"
        />
        <GbuInputText
          class="oj-sm-margin-2x-top"
          labelEdge="inside"
          labelHint="Entered by Email"
          data-testid="enteredByEmail"
          value={formData.enteredByEmail}
        />
        <GbuInputText
          class="oj-sm-margin-2x-top"
          labelEdge="inside"
          labelHint="Funds Override Approver Email"
          data-testid="fundsOverrideApproverEmail"
          value={''}
        />
        <GbuInputDate
          class="oj-sm-margin-2x-top"
          labelEdge="inside"
          labelHint="Creation Date"
          data-testid="creationDate"
          value={formData.creationDate}
        />
        <GbuInputDate
          class="oj-sm-margin-2x-top"
          labelEdge="inside"
          labelHint="Last Updated Date"
          data-testid="updatedDate"
          value={formData.lastUpdateDate}
        />
      </GbuFormLayout>
    </>
  );
};

export default DynamicFormLayout;
