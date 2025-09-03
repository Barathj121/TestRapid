import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuFormLayout, GbuInputText, GbuLabel, GbuLabelValue, GbuSelectSingle } from '@gbu/rapid-components';
import { FIELD_DISPLAY, FIELD_TYPE, OPTIONS } from '../constants';

/**
 * Functional component for step5 in guided process
 *
 * @returns VNode for the review step of guided process
 */
const DrawerStep5: FunctionalComponent = () => {
  const { gbuData } = useGuidedProcess();
  const dataProvider1 = useArrayDataProvider(OPTIONS, {
    keyAttributes: 'value',
  });

  let typeString = '';
  if (gbuData['fieldType']) {
    typeString = (gbuData['fieldType'] as []).map((ftk) => FIELD_TYPE.find((ft) => ft.value === ftk)?.label).toString();
  }

  let displayString = '';
  if (gbuData['fieldDisplay']) {
    displayString = (gbuData['fieldDisplay'] as []).map((ftk) => FIELD_DISPLAY.find((ft) => ft.value === ftk)?.label).toString();
  }

  return (
    <GbuFormLayout>
      {/*<!-- Step 1: Field Type Simple Form -->*/}
      <div class="oj-sm-12 oj-flex-item oj-panel">
        <div class="oj-typography-subheading-xs">Field Selection</div>
        <hr />
        <GbuLabelValue>
          <oj-label slot="label">What's this field type?</oj-label>
          <span slot="value">{typeString}</span>
        </GbuLabelValue>
        <GbuLabelValue>
          <oj-label slot="label">When will this field be displayed?</oj-label>
          <span slot="value">{displayString}</span>
        </GbuLabelValue>
      </div>

      {/*<!-- Step 2: Work Details Dynamic Form -->*/}
      <div class="oj-sm-12 oj-sm-margin-4x-top oj-flex-item oj-panel">
        <div class="oj-typography-subheading-xs">Work Details</div>
        <hr />
        <div class="oj-flex oj-sm-flex-direction-column">
          <div class="oj-flex-item  oj-sm-margin-4x-top">
            <GbuLabel class="oj-sm-margin-2x-bottom">Product</GbuLabel>
            <GbuSelectSingle readonly data={dataProvider1} labelHint="Item" class="oj-sm-margin-2x-bottom" />
            <GbuSelectSingle readonly data={dataProvider1} labelHint="Structure Name" class="oj-sm-margin-2x-bottom" />
            <GbuSelectSingle readonly data={dataProvider1} labelHint="Completion Subinventory" class="oj-sm-margin-2x-bottom" />
            <GbuInputText readonly labelHint="Structure Type" disabled={true} class="oj-sm-margin-2x-bottom" />
          </div>
          <div class="oj-flex-item  oj-sm-margin-4x-top">
            <GbuLabel class="oj-sm-margin-2x-bottom">Definitions</GbuLabel>
            <GbuSelectSingle readonly data={dataProvider1} labelHint="Name" class="oj-sm-margin-2x-bottom" />
            <GbuInputText readonly labelHint="Type" class="oj-sm-margin-2x-bottom" />
            <GbuInputText readonly labelHint="Version" class="oj-sm-margin-2x-bottom" />
            <GbuSelectSingle readonly data={dataProvider1} labelHint="Product Priority" class="oj-sm-margin-2x-bottom" />
          </div>
        </div>
      </div>

      {/*<!-- Step 3: Job Details Simple Form -->*/}
      <div class="oj-sm-12 oj-sm-margin-4x-top oj-flex-item oj-panel">
        <div class="oj-typography-subheading-xs">Job Details</div>
        <hr />
        <GbuLabelValue>
          <oj-label slot="label">Job Details</oj-label>
          <span slot="value">{gbuData['jobDetail'] as string}</span>
        </GbuLabelValue>
        <GbuLabelValue>
          <oj-label slot="label">Job Description</oj-label>
          <span slot="value">{gbuData['jobDescription'] as string}</span>
        </GbuLabelValue>
      </div>

      {/*<!-- Step 4: Compensation Simple Form -->*/}
      <div class="oj-sm-12 oj-sm-margin-4x-top oj-flex-item oj-panel">
        <div class="oj-typography-subheading-xs">Compensation</div>
        <hr />
        <GbuLabelValue>
          <oj-label slot="label">Salary</oj-label>
          <span slot="value">{JSON.stringify(gbuData['salary'])}</span>
        </GbuLabelValue>
        <GbuLabelValue>
          <oj-label slot="label">Bonus</oj-label>
          <span slot="value">{JSON.stringify(gbuData['bonus'])}</span>
        </GbuLabelValue>
      </div>
    </GbuFormLayout>
  );
};

export default DrawerStep5;
