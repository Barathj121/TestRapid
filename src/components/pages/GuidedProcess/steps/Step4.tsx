import type { FunctionalComponent } from 'preact';
import { usePage, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuFormLayout, GbuCInputText, GbuLabelValue } from '@gbu/rapid-components';

/**
 * Functional component for step4 in guided process
 *
 * @returns VNode for the fourth step of guided process
 */
const Step4: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step4',
  });

  return (
    <>
      <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="bonus"
            label-hint="Bonus"
            data-testid="bonus"
            value={gbuData.bonus}
            slot="value"
            input-prefix="$"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, bonus: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
      </GbuFormLayout>
    </>
  );
};

export default Step4;
