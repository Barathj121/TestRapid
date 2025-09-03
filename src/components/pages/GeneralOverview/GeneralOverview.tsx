import type { FunctionalComponent } from 'preact';
import {
  useArrayDataProvider,
  useConfiguration,
  useGbuMetadataService,
  useMutableArrayDataProvider,
  usePage,
  usePageHeader,
  useRouting,
} from '@gbu/rapid-providers';
import { GbuGeneralOverviewPage } from '@gbu/rapid-pages';
import { CONTEXTUAL_INFO, DISPLAY_OPTIONS, PRIMARY_ACTION, SWITCHER_DATA } from './assets/GeneralOverview.const';
import { GbuCMessageToast, GbuFormLayout, GbuInAppNavigationEnhanced, GbuInputText, GbuListView, GbuSection } from '@gbu/rapid-components';
import type { GbuInAppNavigationItems, GbuInAppNavigationItemsResponseData } from '@gbu/rapid-models';
import { useState, useEffect, useCallback } from 'preact/hooks';
import { configurationDefaults } from '../../../constants/configuration';
import { useNavigate } from 'react-router-dom';

/**
 * Type for Messages
 */
export interface Messages {
  id: string;
  severity: string;
  summary: string;
  value: number;
}

/**
 * Types for Requisition Item
 */
export interface RequisitionItem {
  RequisitionHeaderId: number;
  Requisition: string;
  RequisitioningBUId: number;
  RequisitioningBU: string;
  PreparerId: number;
  Preparer: string;
  PreparerEmail: string;
  Description: string;
  FunctionalCurrencyCode: string;
}

/**
 * Types for Requisitions Mock Service
 */
export interface RequisitionMockService<T> {
  items: T[];
}

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const GeneralOverview: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const { onRouteChange } = useRouting();
  const [inAppNavItems, setInAppNavItems] = useState<GbuInAppNavigationItems[]>([]);
  const inAppNavItemsDataProvider = useArrayDataProvider<GbuInAppNavigationItems>(inAppNavItems, { keyAttributes: 'id' });
  const [toastMessage] = useState(useMutableArrayDataProvider<Messages>([], { keyAttributes: 'id' }));
  const navigate = useNavigate();
  const navigateCallback = useCallback(() => {
    navigate('/home');
  }, [navigate]);
  const listItemsDP = useMutableArrayDataProvider<{ RequisitionHeaderId: number }>([], { keyAttributes: 'RequisitionHeaderId' });
  const [requisitionItem, setRequisitionItem] = useState<RequisitionItem>();

  usePageHeader({
    pageTitle: 'GbuGeneralOverviewPage',
    pageSubtitle: 'oj-sp-general-overview-page',
    showHeader: false,
  });

  usePage({
    id: 'general-overview',
    layout: 'fixedWidth',
  });

  const data = useMutableArrayDataProvider(SWITCHER_DATA, {
    keyAttributes: 'value',
  });

  /**
   * Triggered when the close button in the toast message has been clicked
   */
  const handleCloseAction = useCallback(
    (event) => {
      let data = toastMessage.data.slice();
      const closeMessageKey = event.detail.data.id;
      data = data.filter((message) => message.id !== closeMessageKey);
      toastMessage.data = data;
    },
    [toastMessage]
  );

  const showToastMessage = useCallback(
    (message, id): void => {
      const data: Messages[] = toastMessage.data.slice();
      data.push({
        id,
        severity: 'confirmation',
        summary: message,
        value: 1000,
      });
      toastMessage.data = data;
    },
    [toastMessage]
  );

  /**
   * Triggered when a primary action button has been clicked
   */
  const onPrimaryAction = (): void => {
    showToastMessage('Primary action button clicked', 'primary');
  };

  useEffect(() => {
    (async () => {
      const inAppNavigationResponse = await getMetadata<GbuInAppNavigationItemsResponseData<GbuInAppNavigationItems>>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.IN_APP_NAVIGATION_ITEMS_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const items = inAppNavigationResponse.data;
      setInAppNavItems(items);

      const requisitionServiceResponse = await getMetadata<RequisitionMockService<RequisitionItem>>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.GENERAL_OVERVIEW_PAGE_REQUISTION_DATA_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const requisitionsItems = requisitionServiceResponse.items;
      listItemsDP.data = requisitionsItems;
      setRequisitionItem(requisitionServiceResponse.items[0]);
    })();
  }, [configuration, getMetadata, listItemsDP]);

  /**
   * Handle In App Navigation Item click
   *
   * @param event - onspSelectionAction event
   */
  const handleInAppNavItemsClicked = (event: CustomEvent): void => {
    const id = event.detail.currentId;
    onRouteChange({ id });
  };

  return (
    <>
      <GbuGeneralOverviewPage
        badge={{
          text: 'Success',
          status: 'success',
        }}
        timestamp={new Date().toISOString()}
        contextualInfo={CONTEXTUAL_INFO}
        selectContext={{
          data,
          labelHint: 'Context',
          itemText: 'displayLabel',
        }}
        selectContextValue={'smartWatches'}
        avatar={{
          initials: 'GO',
        }}
        displayOptions={DISPLAY_OPTIONS}
        primaryAction={PRIMARY_ACTION}
        onspPrimaryAction={onPrimaryAction}
        onspGoToParent={navigateCallback}
        info={
          <GbuSection sectionTitle={requisitionItem?.RequisitionHeaderId as unknown as string}>
            <GbuFormLayout maxColumns={1} readonly={true}>
              <GbuInputText readonly={true} labelHint="RequisitionHeaderId" value={requisitionItem?.RequisitionHeaderId} />
              <GbuInputText readonly={true} labelHint="RequisitioningBUId" value={requisitionItem?.RequisitioningBUId} />
              <GbuInputText readonly={true} labelHint="RequisitioningBU" value={requisitionItem?.RequisitioningBU} />
              <GbuInputText readonly={true} labelHint="Requisition" value={requisitionItem?.Requisition} />
              <GbuInputText readonly={true} labelHint="Description" value={requisitionItem?.Description} />
              <GbuInputText readonly={true} labelHint="FunctionalCurrencyCode" value={requisitionItem?.FunctionalCurrencyCode} />
              <GbuInputText readonly={true} labelHint="PreparerId" value={requisitionItem?.PreparerId} />
              <GbuInputText readonly={true} labelHint="Preparer" value={requisitionItem?.Preparer} />
              <GbuInputText readonly={true} labelHint="PreparerEmail" value={requisitionItem?.PreparerEmail} />
            </GbuFormLayout>
          </GbuSection>
        }
      >
        <GbuSection sectionTitle="Smart Watches" id="sectionSmartWatches">
          <GbuListView
            data-testid="smart-watches-list"
            aria-label="list of items"
            data={listItemsDP}
            selectionMode={'single'}
            selectionRequired={false}
          >
            <template
              slot={'itemTemplate'}
              render={({ data }) => {
                return (
                  <oj-sp-list-item-template
                    columns={[{ primaryText: data.RequisitionHeaderId, secondaryText: data.RequisitionHeaderId, tertiaryText: data.Description }]}
                    primaryAction={{
                      label: 'Share',
                      icon: 'oj-ux-ico-share',
                      display: 'on',
                    }}
                  />
                );
              }}
            />
          </GbuListView>
        </GbuSection>
      </GbuGeneralOverviewPage>
      <GbuInAppNavigationEnhanced
        visible={true}
        navigationData={inAppNavItemsDataProvider}
        selection={'general-overview'}
        onspSelectionChanged={handleInAppNavItemsClicked}
      />
      <GbuCMessageToast data={toastMessage} onojClose={handleCloseAction} />
    </>
  );
};

export default GeneralOverview;
