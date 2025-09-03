import type { FunctionalComponent } from 'preact';
import { usePage, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuCTextArea, GbuLabelValue, GbuSection } from '@gbu/rapid-components';

/**
 * Functional component for step9 in guided process
 *
 * @returns VNode for the nineth step of guided process
 */
const Step9: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step9',
  });

  return (
    <>
      <GbuSection sectionTitle="Comments" data-testId="comments">
        <GbuLabelValue colspan={3}>
          <GbuCTextArea
            label-hint="Description"
            rows={6}
            slot="value"
            value={gbuData.comments}
            placeholder="Please enter the description details."
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, comments: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
      </GbuSection>
    </>
  );
};

export default Step9;
