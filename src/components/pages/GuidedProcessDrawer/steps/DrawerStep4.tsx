import type { FunctionalComponent } from 'preact';
import { useGuidedProcess } from '@gbu/rapid-providers';
import { GbuInputCurrency } from '@gbu/rapid-components';
import 'oj-sp/input-currency/loader';
import { useCallback } from 'preact/hooks';

/**
 * Functional component for step4 in guided process
 *
 * @returns VNode for the compensation step of guided process
 */
const DrawerStep4: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  const handleFieldChange = useCallback(
    (event: CustomEvent, fieldName: string) => {
      gbuData[fieldName] = event.detail.value;
      updateGbuData(gbuData);
    },
    [gbuData, updateGbuData]
  );

  return (
    <>
      {(!gbuData['compensationType'] || gbuData['compensationType'] == 'salary') && (
        <GbuInputCurrency
          currencyDisplay="symbol"
          labelHint="Salary"
          value={0}
          min={0}
          max={100}
          autofocus
          onvalueChanged={(e) => handleFieldChange(e, 'salary')}
        />
      )}
      {gbuData['compensationType'] == 'bonus' && (
        <GbuInputCurrency value={0} labelHint="Bonus" currencyDisplay="symbol" autofocus onvalueChanged={(e) => handleFieldChange(e, 'bonus')} />
      )}
    </>
  );
};

export default DrawerStep4;
