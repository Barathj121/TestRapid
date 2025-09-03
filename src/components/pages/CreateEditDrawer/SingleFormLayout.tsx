import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider } from '@gbu/rapid-providers';
import { GbuCheckboxset, GbuFormLayout, GbuInputText, GbuSelectSingle } from '@gbu/rapid-components';

/**
 *  Example Create Edit Drawer page - SingleFormLayout for RAPID applications.
 *
 *  @returns JSX for the Create Edit Drawer - SingleFormLayout Drawer.
 */
export const SingleFormLayout: FunctionalComponent = () => {
  const dataKey = { keyAttributes: 'value' };
  const itemData = [
    { value: 'AS4751100', label: 'AS4751100' },
    { value: 'AS4751101', label: 'AS4751101' },
  ];
  const itemDataDP = useArrayDataProvider(itemData, dataKey);

  const structureNameData = [
    { value: 'production', label: 'Production' },
    { value: 'preproduction', label: 'Pre Production' },
  ];
  const structureNameDataDP = useArrayDataProvider(structureNameData, dataKey);

  const completionSubinventoryData = [
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
  ];
  const completionSubinventoryDP = useArrayDataProvider(completionSubinventoryData, dataKey);

  const checkboxTrackSerial = [{ value: 'trackSerialNumber', label: 'Track Serial Number' }];
  const cheeckboxDP = useArrayDataProvider(checkboxTrackSerial, dataKey);

  return (
    <>
      <GbuFormLayout id="simpleFormLayout" class="oj-formlayout-full-width">
        <GbuSelectSingle class="oj-sm-margin-2x-top" labelHint="Item" value={''} data={itemDataDP} label-edge="inside" />
        <GbuSelectSingle class="oj-sm-margin-6x-top" labelHint="Structure Name" value={''} data={structureNameDataDP} label-edge="inside" />
        <GbuSelectSingle
          class="oj-sm-margin-6x-top"
          labelHint="Completion Subinventory"
          value={''}
          data={completionSubinventoryDP}
          label-edge="inside"
        />
        <GbuSelectSingle class="oj-sm-margin-6x-top" labelHint="Structure Item Type" value={'Standard'} disabled />
        <GbuInputText class="oj-sm-margin-6x-top" disabled labelHint={'Locator'} value={'Completion Locator'} />
        <GbuCheckboxset class="oj-sm-margin-6x-top" options={cheeckboxDP} />
      </GbuFormLayout>
    </>
  );
};

export default SingleFormLayout;
