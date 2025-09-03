import type { FunctionalComponent } from 'preact';
import { useArrayDataProvider, usePage } from '@gbu/rapid-providers';
import { GbuCTextArea, GbuCheckboxset, GbuFormLayout, GbuCInputText, GbuLabelValue } from '@gbu/rapid-components';
import { useGuidedProcess } from '@gbu/rapid-providers';

const checkboxDataProviderOption = {
  keyAttributes: 'value',
};
const salaryStepsData = [{ value: 'salarySteps', label: 'Enable Salary Steps' }];
const employmentHistoryData = [{ value: 'empHistory', label: 'Enable Employment History Steps' }];

/**
 * Functional component for step2 in guided process
 *
 * @returns VNode for the second step of guided process
 */
const Step2: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step2',
  });

  const salarySteps = useArrayDataProvider(salaryStepsData, checkboxDataProviderOption);
  const employmentHistory = useArrayDataProvider(employmentHistoryData, checkboxDataProviderOption);
  return (
    <>
      <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="jobDetails"
            label-hint="Job details"
            value={gbuData.jobDetails}
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, jobDetails: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCTextArea
            placeholder="Please enter the description details."
            value={gbuData.jobDescription}
            label-hint="Description"
            rows={6}
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, jobDescription: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuCheckboxset
          options={salarySteps}
          labelHint={'Show salary steps'}
          value={gbuData.salaryStepsValue as Array<string>}
          onvalueChanged={(ev) => {
            if (ev.detail.value?.length) {
              updateGbuData((previousData) => {
                return { ...previousData, displaySalaryStep: true, salaryStepsValue: ['salarySteps'] };
              });
            } else {
              updateGbuData((previousData) => {
                return { ...previousData, displaySalaryStep: false, salaryStepsValue: [] };
              });
            }
          }}
        />
        <GbuCheckboxset
          options={employmentHistory}
          labelHint={'Show employment history steps'}
          value={gbuData.empHistoryStepsValue as Array<string>}
          onvalueChanged={(ev) => {
            if (ev.detail.value?.length) {
              updateGbuData((previousData) => {
                return { ...previousData, displayEmpHistoryStep: true, empHistoryStepsValue: ['empHistory'] };
              });
            } else {
              updateGbuData((previousData) => {
                return { ...previousData, displayEmpHistoryStep: false, empHistoryStepsValue: [] };
              });
            }
          }}
        />
      </GbuFormLayout>
    </>
  );
};

export default Step2;
