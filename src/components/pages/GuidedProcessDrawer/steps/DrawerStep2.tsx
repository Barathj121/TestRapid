import type { FunctionalComponent } from 'preact';
import { GbuFormLayout, GbuInputText, GbuLabel, GbuRadioset, GbuSelectSingle, GbuTextArea } from '@gbu/rapid-components';
import { useArrayDataProvider } from '@gbu/rapid-providers';
import { CURRENCY, OPTIONS } from '../constants';

/**
 * Functional component for step2 in guided process
 *
 * @returns VNode for the second step of guided process
 */
const DrawerStep2: FunctionalComponent = () => {
  const dataProvider = useArrayDataProvider(CURRENCY, {
    keyAttributes: 'value',
  });
  const dataProvider1 = useArrayDataProvider(OPTIONS, {
    keyAttributes: 'value',
  });

  return (
    <GbuFormLayout>
      <GbuInputText label-hint={'Requisitioning BU'} />
      <GbuInputText label-hint={'PreparerId'} required={true} />
      <GbuInputText label-hint={'ApprovedById'} />
      <GbuRadioset options={dataProvider} value={'usd'} labelHint="Currency" />
      <GbuTextArea slot={'value'} rows={4} labelHint="Description" />
      <div class="oj-flex oj-sm-flex-direction-column">
        <div class="oj-flex-item  oj-sm-margin-4x-top">
          <GbuLabel class="oj-sm-margin-2x-bottom">Product</GbuLabel>
          <GbuSelectSingle data={dataProvider1} labelHint="Item" class="oj-sm-margin-2x-bottom" />
          <GbuSelectSingle data={dataProvider1} labelHint="Structure Name" class="oj-sm-margin-2x-bottom" />
          <GbuSelectSingle data={dataProvider1} labelHint="Completion Subinventory" class="oj-sm-margin-2x-bottom" />
          <GbuInputText labelHint="Structure Type" disabled={true} class="oj-sm-margin-2x-bottom" />
        </div>
        <div class="oj-flex-item  oj-sm-margin-4x-top">
          <GbuLabel class="oj-sm-margin-2x-bottom">Definitions</GbuLabel>
          <GbuSelectSingle data={dataProvider1} labelHint="Name" class="oj-sm-margin-2x-bottom" />
          <GbuInputText labelHint="Type" class="oj-sm-margin-2x-bottom" />
          <GbuInputText labelHint="Version" class="oj-sm-margin-2x-bottom" />
          <GbuSelectSingle data={dataProvider1} labelHint="Product Priority" class="oj-sm-margin-2x-bottom" />
        </div>
      </div>
    </GbuFormLayout>
  );
};

export default DrawerStep2;
