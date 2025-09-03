import type { FunctionalComponent, VNode } from 'preact';
import {
  SmartSearchPageProvider,
  useArrayDataProvider,
  useConfiguration,
  useEmptyState,
  useGbuMetadataService,
  useMutableArrayDataProvider,
  usePage,
  useRouting,
  useSmartSearch,
} from '@gbu/rapid-providers';
import { GbuVisualSpacePage } from '@gbu/rapid-pages';
import {
  GbuCollectionContainer,
  GbuGeneralDrawer,
  GbuInAppNavigation,
  GbuLabel,
  GbuListView,
  GbuSmartSearch,
  GbuThematicMap,
  GbuThematicMapArea,
} from '@gbu/rapid-components';
import { configurationDefaults } from '../../../constants/configuration';
import { useMemo, useState } from 'preact/hooks';
import { BadgePosition, BadgeStatus, BadgeStyle } from 'oj-sp/common/badge';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { exampleSearchConfig } from './resources/searchConfig.const';
import { IN_APP_NAV_ITEMS, CONTEXT_MENU_ITEMS } from './resources/VisualSpace.const';
import type { GbuInAppNavigationItems } from '@gbu/rapid-models';
import { ColorAttributeGroupHandler } from 'ojs/ojattributegrouphandler';
import './VisualSpacePage.css';
import { PRIMARY_ACTION_DISPLAY } from 'oj-sp/visual-space-page/common/interfaces';

import jsonData from './resources/map-provider.json';

/**
 * List Item Response Type
 */
export interface ListItemsResponseType {
  id: string;
  name: string;
  email: string;
  orderKey: string;
  orderDescription: string;
  orderType: string;
  orderStatus: string;
}
/**
 * Context Menu Items Response Type
 */
export interface ContextMenuItemsResponseType {
  id: string;
  value: string;
  label: string;
  address: string;
  avatarSrc: string;
  avatarInitials: string;
  iconClass: string;
  iconAltText: string;
}
/**
 * ResponseType for List Items
 */
export interface ResponseType {
  listItemsData: ListItemsResponseType[];
  contextMenuItemsData: ContextMenuItemsResponseType[];
}
/**
 * Type for Drawer Data
 */
export interface DrawerDataType {
  customerName: string;
  orderID: string;
  orderDescription: string;
}

/**
 *  Example VisualSpace page for RAPID applications.
 *
 *  @returns JSX for the VisualSpace page.
 */
export const VisualSpacePage: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const { showEmptyState } = useEmptyState();
  const { onRouteChange } = useRouting();
  const dataProviderKey = { keyAttributes: 'id' };
  const listItemsDP = useMutableArrayDataProvider<{ id: string }>([], dataProviderKey);
  const inAppNavItemsDP = useArrayDataProvider<GbuInAppNavigationItems>(IN_APP_NAV_ITEMS, dataProviderKey);
  const [endOpened, setEndOpened] = useState(false);
  const [drawerData, setDrawerData] = useState<DrawerDataType>();
  const contextMenuItemsDP = new ArrayDataProvider<string, object[]>(CONTEXT_MENU_ITEMS, dataProviderKey);

  usePage({
    id: 'visual-space-page',
    layout: 'edgeToEdge',
  });

  const { searchResultsDp, setSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig,
  });

  const thematicMap = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = jsonData as any;
    const areaData = new ArrayDataProvider(data.geo['features'], {
      keyAttributes: '@index',
    });
    const colorAttributeGroupHandler = new ColorAttributeGroupHandler();
    return (
      <GbuThematicMap
        zooming="auto"
        panning="auto"
        animationOnDisplay="auto"
        areaData={areaData}
        selectionMode="single"
        class="thematic-map"
        mapProvider={{ propertiesKeys: data.keys, geo: data.geo }}
      >
        <template
          slot="areaTemplate"
          render={(area) => (
            <GbuThematicMapArea color={colorAttributeGroupHandler.getValue(area.data.properties.CC3)} location={area.data.properties.CC3} />
          )}
        />
      </GbuThematicMap>
    );
  }, []);

  useMemo(() => {
    (async () => {
      try {
        const response = await getMetadata<ResponseType>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.VISUAL_SPACE_PAGE_LIST_ITEMS_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });

        const itemList = response.listItemsData;
        listItemsDP.data = itemList;
        setSearchResultsDp(new ListDataProviderView(listItemsDP) as ListDataProviderView<number, unknown, string, unknown>);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
    })();
  }, [
    configuration.METADATA_ENDPOINT,
    configuration.USER_ID,
    configuration.USER_PARTNER_ID,
    configuration.USER_ROLES,
    configuration.USER_TENANT_ID,
    configuration.VISUAL_SPACE_PAGE_LIST_ITEMS_DOCUMENT_ID,
    configuration.host,
    getMetadata,
    listItemsDP,
    showEmptyState,
    setSearchResultsDp,
  ]);

  /**
   * Handle In App Navigation Item click
   *
   * @param event - onspSelectionAction event
   */
  const handleInAppNavItemsClicked = (event: CustomEvent): void => {
    const id = event.detail.currentId;
    onRouteChange({ id });
  };

  console.warn(searchResultsDp);

  return (
    <>
      <GbuVisualSpacePage
        pageTitle="GBU VisualSpace Page"
        primaryAction={{
          label: 'Primary',
          display: PRIMARY_ACTION_DISPLAY.ON,
        }}
        selectContext={{
          data: contextMenuItemsDP,
          secondaryText: 'address',
          displayOptions: {
            search: true,
          },
          avatar: {
            src: 'avatarSrc',
            initials: 'avatarInitials',
          },
          icon: {
            class: 'iconClass',
            altText: 'iconAltText',
          },
        }}
        selectContextValue={'Audio'}
        detailOpened={endOpened}
        search={<GbuSmartSearch id="visualSpacePageSmartSearch" />}
        interactiveList={
          <GbuCollectionContainer displayOptions={{ add: 'off', delete: 'off', columns: 'off', export: 'off', selector: 'off' }}>
            <GbuListView
              data-testid="customer-list"
              aria-label="list of items"
              data={searchResultsDp}
              selectionMode={'single'}
              selectionRequired={false}
            >
              <template
                slot={'itemTemplate'}
                render={({ data }) => {
                  return (
                    <oj-sp-list-item-template
                      badge={{
                        text: data.orderType,
                        status: data.orderStatus as BadgeStatus,
                        style: BadgeStyle.strong,
                        position: BadgePosition.leading,
                      }}
                      columns={[{ primaryText: data.name, secondaryText: data.email }]}
                      primaryAction={{
                        label: 'Open Drawer',
                        icon: 'oj-ux-ico-drawer',
                        display: 'on',
                      }}
                      onspPrimaryAction={() => {
                        setDrawerData({
                          customerName: data.name,
                          orderID: data.orderKey,
                          orderDescription: data.orderDescription1,
                        });
                        setEndOpened(true);
                      }}
                    />
                  );
                }}
              />
            </GbuListView>
          </GbuCollectionContainer>
        }
        detail={
          <>
            <GbuGeneralDrawer
              drawerTitle="Drawer Title"
              drawerSize="sm"
              onspClose={() => {
                setEndOpened(false);
              }}
            >
              <h4>{drawerData?.customerName}</h4>
              <GbuLabel>Key: {drawerData?.orderID}</GbuLabel>
              <hr />
              <p class="oj-sm-padding-4x-top">{drawerData?.orderDescription}</p>
              <p class="oj-sm-padding-3x-top">{drawerData?.orderDescription}</p>
              <p class="oj-sm-padding-3x-top">{drawerData?.orderDescription}</p>
            </GbuGeneralDrawer>
          </>
        }
      >
        {thematicMap}
      </GbuVisualSpacePage>
      <GbuInAppNavigation
        visible={true}
        navigationData={inAppNavItemsDP}
        selection={'visual-space-page'}
        onspSelectionChanged={handleInAppNavItemsClicked}
      />
    </>
  );
};

/**
 * Wrapper for adding providers.
 *
 * @returns VNode The wrapped page in providers.
 */
export default function DemoPageWithProvider(): VNode {
  return (
    <SmartSearchPageProvider>
      <VisualSpacePage />
    </SmartSearchPageProvider>
  );
}
