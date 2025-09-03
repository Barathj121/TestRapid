import type { FunctionalComponent } from 'preact';
import { usePage, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuCTextArea, GbuFormLayout, GbuCInputText, GbuLabelValue } from '@gbu/rapid-components';
import type { EmpHistory } from '../GuidedProcess';

/**
 * Functional component for step5 in guided process
 *
 * @returns VNode for the fifth step of guided process
 */
const Step5: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step5',
  });
  const empHistory = gbuData.empHistory as EmpHistory;
  const stepDetails = empHistory.step5;

  return (
    <>
      <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="employerName"
            label-hint="Employer Name"
            value={stepDetails.name}
            slot="value"
            onvalueChanged={(ev) => {
              const empInfo = { ...(empHistory as EmpHistory) };
              empInfo.step5.name = ev.detail.value;
              updateGbuData((previousData) => {
                return { ...previousData, empHistory: empInfo };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="position"
            label-hint="Position/Job Title"
            value={stepDetails.position}
            slot="value"
            onvalueChanged={(ev) => {
              const empInfo = { ...(empHistory as EmpHistory) };
              empInfo.step5.position = ev.detail.value;
              updateGbuData((previousData) => {
                return { ...previousData, empHistory: empInfo };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="ref"
            label-hint="Contact Reference"
            value={stepDetails.ref}
            slot="value"
            onvalueChanged={(ev) => {
              const empInfo = { ...(empHistory as EmpHistory) };
              empInfo.step5.ref = ev.detail.value;
              updateGbuData((previousData) => {
                return { ...previousData, empHistory: empInfo };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCTextArea
            label-hint="Description"
            rows={6}
            slot="value"
            value={stepDetails.description}
            onvalueChanged={(ev) => {
              const empInfo = { ...(empHistory as EmpHistory) };
              empInfo.step5.description = ev.detail.value;
              updateGbuData((previousData) => {
                return { ...previousData, empHistory: empInfo };
              });
            }}
          />
        </GbuLabelValue>
      </GbuFormLayout>
    </>
  );
};

export default Step5;
