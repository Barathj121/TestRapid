import type { FunctionalComponent } from 'preact';
import { useMutableArrayDataProvider, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuCheckboxset, GbuFormLayout } from '@gbu/rapid-components';
import { useCallback } from 'preact/hooks';
import { FIELD_TYPE, FIELD_DISPLAY } from '../constants';

/**
 * Functional component for step1 in guided process
 *
 * @returns VNode for the first step of guided process
 */
const DrawerStep1: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();
  const dataProvider = useMutableArrayDataProvider(FIELD_TYPE, {
    keyAttributes: 'value',
  });

  const dataProvider1 = useMutableArrayDataProvider(FIELD_DISPLAY, {
    keyAttributes: 'value',
  });

  const handleFieldChange = useCallback(
    (event: CustomEvent, fieldName: string) => {
      gbuData[fieldName] = event.detail.value;
      updateGbuData(gbuData);
    },
    [gbuData, updateGbuData]
  );

  return (
    <GbuFormLayout>
      <GbuCheckboxset
        options={dataProvider}
        value={gbuData['fieldType'] as []}
        onvalueChanged={(e) => handleFieldChange(e, 'fieldType')}
        label-hint="What type of field do you want to add?"
        required={true}
      />
      <GbuCheckboxset
        options={dataProvider1}
        value={gbuData['fieldDisplay'] as []}
        onvalueChanged={(e) => handleFieldChange(e, 'fieldDisplay')}
        label-hint="When will this field be displayed?"
      />
    </GbuFormLayout>
  );
};

export default DrawerStep1;
