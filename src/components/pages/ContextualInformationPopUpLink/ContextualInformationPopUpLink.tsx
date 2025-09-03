import type { FunctionalComponent } from 'preact';
import { getMetadata, useConfiguration, useMutableArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import {
  GbuCInputDateText,
  GbuCInputText,
  GbuCListItemLayout,
  GbuContextualInformationPopUpLink,
  GbuCTextArea,
  GbuFormLayout,
  GbuListView,
} from '@gbu/rapid-components';
import { configurationDefaults } from '../../../constants/configuration';
import { useCallback, useState, useEffect } from 'preact/hooks';
import britta from '../../../assets/images/folded-layout/20sAAWoman2.png';
import camille from '../../../assets/images/folded-layout/40sCaucWoman.png';
import peter from '../../../assets/images/folded-layout/50sAsianMan.png';

/**
 * Type for Contextual Information Pop Up Link Data
 */
interface data {
  id: string;
  launcherText: string;
  primaryText: string;
  secondaryText: string;
  location: string;
  lastName: string;
  startDate: string;
  navigationAction: {
    display: 'on' | 'off';
  };
  primaryActions: Array<{
    id: string;
    label: string;
    display: 'on' | 'off';
  }>;
  avatar: {
    src: string;
  };
  icon: string;
}

/**
 * ContextualInformationPopUpLink demo implementation
 *
 * @returns Functional Component
 */
export const ContextualInformationPopUpLink: FunctionalComponent = () => {
  const configuration = useConfiguration(configurationDefaults);
  const dataProvider = useMutableArrayDataProvider<data>([], {
    keyAttributes: 'id',
  });
  const [eventNotificationMessage, setEventNotificationMessage] = useState('');

  usePageHeader({
    pageTitle: 'Contextual Information Pop Up Link',
    showHeader: true,
    displayOptions: {
      goToParent: false,
    },
  });

  usePage({
    id: 'contextual-information-popup-link',
    layout: 'fixedWidth',
  });

  useEffect(() => {
    (async () => {
      try {
        const data: { data: data[] } = await getMetadata({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.CONTEXTUAL_INFORMATION_POPUP_PAGE_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });

        dataProvider.data = data.data;
      } catch (error) {
        console.warn(error);
      }
    })();
  }, [configuration, dataProvider]);

  const getImage = useCallback((id): string => {
    const imageSrc = [
      { id: '1', src: britta },
      { id: '2', src: camille },
      { id: '3', src: peter },
    ];
    const srcObj = imageSrc.find((ele) => ele.id == id);
    if (srcObj !== undefined) return srcObj.src;
    return '';
  }, []);

  const actionHandler = useCallback((event) => {
    setEventNotificationMessage(`${event.detail.actionId} is triggered`);
  }, []);

  return (
    <div>
      <div class="oj-sm-padding-8x-bottom oj-md-padding-2x-start">
        <div>
          <div>
            <h4>Outside list view</h4>
          </div>
          <GbuContextualInformationPopUpLink
            id="contextual-information-popup-link"
            launcherText={'Contextual Info'}
            primaryText={'this is a primary text'}
            secondaryText={'this is a secondary text in contextual information popup'}
            // navigationAction={{ display: listData[0]?.navigationAction.display }}
            primaryActions={[
              {
                id: 'Primary Action 1',
                label: 'Action 1',
              },
              {
                id: 'Primary Action 2',
                label: 'Action 2',
              },
              {
                id: 'Primary Action 3',
                label: 'Action 3',
              },
              {
                id: 'Primary Action 4',
                label: 'Action 4',
              },
            ]}
            onspPrimaryAction={actionHandler}
            onspNavigationAction={(event) => actionHandler(event)}
            avatar={{ src: getImage('1') }}
            icon="oj-ux-ico-emoji-smile"
          >
            <GbuFormLayout readonly={true}>
              <GbuCInputText labelHint="First Name" readonly={true} value="Ishan" />
              <GbuCInputText label-hint="Last Name" readonly={true} value="Khandelwal" />
              <GbuCInputText label-hint="Address" readonly={true} value="Bangalore, India" />
              <GbuCInputDateText value="2014-02-01" label-hint="Start Date" readonly={true} />
              <GbuCInputDateText value="2014-02-01" label-hint="Start Date" readonly={true} />
              <GbuCInputDateText value="2014-02-01" label-hint="Start Date" readonly={true} />
              <GbuCInputDateText value="2014-02-01" label-hint="Start Date" readonly={true} />
            </GbuFormLayout>
          </GbuContextualInformationPopUpLink>
          <GbuFormLayout class="oj-formlayout-full-width">
            <GbuCTextArea
              placeholder="Events would display for component which is outside of list"
              class="oj-form-control-width-md oj-sm-padding-4x-top"
              id="contextualInfoDemoMessages"
              value={eventNotificationMessage}
              rows={1}
              labelHint="Demo Purpose component event logs"
              labelEdge="inside"
            />
          </GbuFormLayout>
        </div>
        <div>
          <h4>Inside List View</h4>
          <div>
            <GbuListView data={dataProvider} class="oj-listview-item-padding-off">
              <template
                slot="itemTemplate"
                render={(item) => (
                  <GbuCListItemLayout>
                    <div>
                      <GbuContextualInformationPopUpLink
                        launcherText={item.data.primaryText}
                        primaryText={item.data.primaryText}
                        secondaryText={item.data.secondaryText}
                        primaryActions={item.data.primaryActions}
                        onspPrimaryAction={actionHandler}
                        icon="oj-ux-ico-emoji-smile"
                        avatar={{ src: getImage(item.data.avatar.src) }}
                      >
                        <GbuFormLayout readonly={true}>
                          <GbuCInputText labelHint="Full Name" readonly={true} value={item.data.primaryText} />
                          <GbuCInputText labelHint="Last Name" readonly={true} value={item.data.lastName} />
                          <GbuCInputText labelHint="Address" readonly={true} value={item.data.location} />
                          <GbuCInputDateText value={item.data.startDate} labelHint="Start Date" readonly={true} />
                        </GbuFormLayout>
                      </GbuContextualInformationPopUpLink>
                    </div>
                    <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                      {item.data.secondaryText}
                    </span>
                  </GbuCListItemLayout>
                )}
              />
            </GbuListView>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ContextualInformationPopUpLink;
