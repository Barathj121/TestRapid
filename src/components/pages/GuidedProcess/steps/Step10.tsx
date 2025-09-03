import type { FunctionalComponent } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import { usePage, useGuidedProcess, useArrayDataProvider } from '@gbu/rapid-providers';
import { GbuCListItemLayout, GbuCTextArea, GbuFormLayout, GbuCInputText, GbuLabelValue, GbuSection, GbuSelectSingle } from '@gbu/rapid-components';
import { COUNTRY_OPTIONS } from '../resources/data/countryDetails.const';
import type { Phone } from '../GuidedProcess';

const countryDataProviderOption = {
  keyAttributes: 'code',
};
/**
 * Functional component for step10 in guided process
 *
 * @returns VNode for the tenth step of guided process
 */
const Step10: FunctionalComponent = () => {
  const { gbuData, updateGbuData } = useGuidedProcess();
  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
    childId: 'step10',
  });

  const dataProvider = useArrayDataProvider(COUNTRY_OPTIONS, countryDataProviderOption);

  const [phoneDetail, setPhoneDetail] = useState({ internationalDialingCode: '', subscriberNumber: '', extensionNumber: '', countryCode: '' });
  const [selectVal, setSelectVal] = useState('');

  useMemo(() => {
    if (gbuData.phone != undefined) {
      setPhoneDetail(gbuData.phone as Phone);
      const country = COUNTRY_OPTIONS.find((ele) => {
        if (ele.code == phoneDetail.countryCode) return ele;
      });
      setSelectVal(country?.code as string);
    }
  }, [gbuData.phone, phoneDetail.countryCode]);

  return (
    <>
      <GbuFormLayout id="myform" maxColumns={3} direction="row" colspan-wrap="nowrap">
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="name"
            label-hint="Name"
            value={gbuData.name}
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, name: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="email"
            label-hint="Email"
            value={gbuData.email}
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, email: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuSelectSingle
          id="selectCountry"
          label-hint="Country"
          label-edge="inside"
          class="oj-form-control-max-width-md"
          data={dataProvider}
          value={selectVal}
          itemText={(itemContext) => {
            return itemContext.data.code;
          }}
          onojValueAction={(ev) => {
            const contrySel = COUNTRY_OPTIONS.find((ele) => {
              if (ele.code == ev.detail.value) return ele;
            });
            const phoneInfo = {
              internationalDialingCode: contrySel?.internationalDialingCode,
              subscriberNumber: phoneDetail.subscriberNumber,
              extensionNumber: phoneDetail.extensionNumber,
              countryCode: phoneDetail.countryCode,
            };
            updateGbuData((previousData) => {
              return { ...previousData, phone: phoneInfo };
            });
          }}
          data-testid="country"
        >
          <template
            slot="itemTemplate"
            render={(item) => (
              <GbuCListItemLayout class="oj-listitemlayout-padding-off">
                <span slot="leading" class="oj-typography-body-md oj-text-color-primary">
                  {item.data.code}
                </span>

                <span class="oj-typography-body-md oj-text-color-primary">{item.data.name}</span>
                <span slot="metadata" class="oj-typography-body-md oj-text-color-secondary">
                  {item.data.internationalDialingCode}
                </span>
              </GbuCListItemLayout>
            )}
          />
        </GbuSelectSingle>

        <GbuCInputText
          id="phone"
          label-hint="Phone"
          value={`${phoneDetail.internationalDialingCode} ${phoneDetail.subscriberNumber}`}
          onvalueChanged={(ev) => {
            const subscriberNumber = ev.detail.value.toString().split(' ')[1];
            if (phoneDetail.subscriberNumber != subscriberNumber) {
              const phoneInfo = {
                internationalDialingCode: phoneDetail.internationalDialingCode,
                subscriberNumber,
                extensionNumber: phoneDetail.extensionNumber,
                countryCode: phoneDetail.countryCode,
              };
              updateGbuData((previousData) => {
                return { ...previousData, phone: phoneInfo };
              });
            }
          }}
        />
        <GbuCInputText
          id="ext"
          label-hint="Ext"
          value={phoneDetail.extensionNumber}
          onvalueChanged={(ev) => {
            const phoneInfo = {
              internationalDialingCode: phoneDetail.internationalDialingCode,
              subscriberNumber: phoneDetail.subscriberNumber,
              extensionNumber: ev.detail.value,
              countryCode: phoneDetail.countryCode,
            };
            updateGbuData((previousData) => {
              return { ...previousData, phone: phoneInfo };
            });
          }}
        />
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="costCenter"
            label-hint="Cost Center"
            value={gbuData.costCentre}
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, costCentre: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="jobDetail"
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
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="salary"
            label-hint="Salary"
            value={gbuData.salary}
            data-testid="salary"
            slot="value"
            input-prefix="$"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, salary: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
        <GbuLabelValue colspan={3}>
          <GbuCInputText
            id="bonus"
            label-hint="Bonus"
            data-testid="bonus"
            value={gbuData.bonus}
            input-prefix="$"
            slot="value"
            onvalueChanged={(ev) => {
              updateGbuData((previousData) => {
                return { ...previousData, bonus: ev.detail.value };
              });
            }}
          />
        </GbuLabelValue>
      </GbuFormLayout>
      <GbuSection sectionTitle="Comments">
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

export default Step10;
