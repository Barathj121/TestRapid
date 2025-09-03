import type { FunctionalComponent } from 'preact';
import { usePage, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuFormLayout, GbuCInputText, GbuLabelValue } from '@gbu/rapid-components';

/**
 * Functional component for step3 in guided process
 *
 * @returns VNode for the third step of guided process
 */
const Step3: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step3',
  });

  return (
    <>
      <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="salary"
            data-testid="salary"
            label-hint="Salary"
            value={gbuData.salary}
            slot="value"
            input-prefix="$"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, salary: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
      </GbuFormLayout>
    </>
  );
};

export default Step3;
