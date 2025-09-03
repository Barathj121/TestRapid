import type { FunctionalComponent } from 'preact';
import { usePage, useGuidedProcess } from '@gbu/rapid-providers';
import { GbuCTextArea, GbuFormLayout, GbuCInputText, GbuLabelValue, GbuCButton } from '@gbu/rapid-components';
import type { EmpHistory } from '../GuidedProcess';
import { useState } from 'preact/hooks';

/**
 * Functional component for step6 in guided process
 *
 * @returns VNode for the sixth step of guided process
 */
const Step6: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step6',
  });

  const empHistory = gbuData.empHistory as EmpHistory;
  const stepDetails = empHistory.step6;
  const [readonly, setReadonly] = useState(stepDetails.readonly);

  /**
   * Handler for readonly
   */
  const onReadonlyChanged = (): void => {
    setReadonly(false);
    const empInfo = { ...(empHistory as EmpHistory) };
    empInfo.step6.readonly = false;
    updateGbuData((previousData) => {
      return { ...previousData, empHistory: empInfo };
    });
    updateGbuData;
  };

  return (
    <>
      {!readonly ? (
        <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
          <GbuLabelValue colspan={3}>
            <GbuCInputText
              id="employerName"
              label-hint="Employer Name"
              value={stepDetails.name}
              slot="value"
              onvalueChanged={(ev) => {
                const empInfo = { ...(empHistory as EmpHistory) };
                empInfo.step6.name = ev.detail.value;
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
                empInfo.step6.position = ev.detail.value;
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
                empInfo.step6.ref = ev.detail.value;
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
                empInfo.step6.description = ev.detail.value;
                updateGbuData((previousData) => {
                  return { ...previousData, empHistory: empInfo };
                });
              }}
            />
          </GbuLabelValue>
        </GbuFormLayout>
      ) : (
        <>
          <div class="oj-flex oj-sm-justify-content-flex-end oj-sm-padding-1x-end">
            <GbuCButton display="icons" chroming="borderless" id="edit" startIcon="oj-ux-ico-edit" onojAction={onReadonlyChanged} />
          </div>
          <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
            <GbuLabelValue colspan={3}>
              <GbuCInputText id="employerName" label-hint="Employer Name" value={stepDetails.name} slot="value" readonly={true} />
            </GbuLabelValue>
            <GbuLabelValue colspan={3}>
              <GbuCInputText id="position" label-hint="Position/Job Title" value={stepDetails.position} slot="value" readonly={true} />
            </GbuLabelValue>
            <GbuLabelValue colspan={3}>
              <GbuCInputText id="ref" label-hint="Contact Reference" value={stepDetails.ref} slot="value" readonly={true} />
            </GbuLabelValue>
            <GbuLabelValue colspan={3}>
              <GbuCTextArea label-hint="Description" id="description" rows={6} slot="value" value={stepDetails.description} readonly={true} />
            </GbuLabelValue>
          </GbuFormLayout>
        </>
      )}
    </>
  );
};

export default Step6;
