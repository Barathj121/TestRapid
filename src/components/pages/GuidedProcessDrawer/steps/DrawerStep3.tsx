import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuFormLayout, GbuInputText, GbuRadioset, GbuTextArea } from '@gbu/rapid-components';
import { useCallback } from 'preact/hooks';
import { COMPENSATION } from '../constants';

/**
 * Functional component for step3 in guided process
 *
 * @returns VNode for the job description step of guided process
 */
const DrawerStep3: FunctionalComponent = () => {
  const dataProvider = useArrayDataProvider(COMPENSATION, {
    keyAttributes: 'value',
  });

  const { gbuData, updateGbuData } = useGuidedProcess();

  /**
   * Event handler for onSelectionChanged event
   *
   * @param event Selection changed event
   */
  const handleFieldChange = useCallback(
    (event: CustomEvent, fieldName: string) => {
      gbuData[fieldName] = event.detail.value;

      window.dispatchEvent(
        new CustomEvent('compensationTypeChange', {
          detail: {
            type: event.detail.value,
          },
        })
      );

      updateGbuData(gbuData);
    },
    [gbuData, updateGbuData]
  );

  return (
    <GbuFormLayout>
      <GbuInputText
        id="guided-process-step3-job-detail"
        label-hint={'Job Details'}
        required
        autofocus
        value={gbuData['jobDetail']}
        onvalueChanged={(e) => handleFieldChange(e, 'jobDetail')}
      />
      <GbuTextArea
        slot={'value'}
        rows={6}
        labelHint="Description"
        value={gbuData['jobDescription']}
        onvalueChanged={(e) => handleFieldChange(e, 'jobDescription')}
      />
      <GbuRadioset
        options={dataProvider}
        value={gbuData['compensationType'] ?? 'usd'}
        labelHint="Compensation Type"
        onvalueChanged={(e) => handleFieldChange(e, 'compensationType')}
      />
    </GbuFormLayout>
  );
};

export default DrawerStep3;
