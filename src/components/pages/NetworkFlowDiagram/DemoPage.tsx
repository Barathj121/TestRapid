import type { FunctionalComponent, VNode } from 'preact';
import {
  SmartSearchPageProvider,
  useArrayDataProvider,
  useMutableArrayDataProvider,
  usePage,
  usePageHeader,
  useRouting,
  useSmartSearch,
} from '@gbu/rapid-providers';
import { GbuVisualSpacePage } from '@gbu/rapid-pages';
import { GbuSmartSearch, GbuCollectionContainer, GbuGeneralDrawer, GbuInAppNavigation, GbuLabel, GbuListView } from '@gbu/rapid-components';
import { useMemo, useState } from 'preact/hooks';
import { BadgePosition, BadgeStatus, BadgeStyle } from 'oj-sp/common/badge';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { exampleSearchConfig } from './resources/searchConfig.const';
import { CONTEXT_MENU_ITEMS, IN_APP_NAV_ITEMS } from '../VisualSpacePage/resources/VisualSpace.const';
import type { GbuInAppNavigationItems } from '@gbu/rapid-models';
import '../VisualSpacePage/VisualSpacePage.css';
import NetworkFlowDiagram from './NetworkFlowDiagram';
import { NetworkFlowDiagramDemoData } from './NetworkFlowDiagramDemoData';
import type { ExtendedNetworkFlowDiagramNode } from 'oj-sp/network-flow-diagram/network-flow-diagram-types';
import { PRIMARY_ACTION_DISPLAY } from 'oj-sp/visual-space-page/common/interfaces';
import './NetworkFlowDiagram.css';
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
 *  Example VisualSpace page for RAPID applications.
 *
 *  @returns JSX for the VisualSpace page.
 */
export const DemoPage: FunctionalComponent = () => {
  const { onRouteChange } = useRouting();
  const dataProviderKey = { keyAttributes: 'id' };
  const listItemsDP = useMutableArrayDataProvider<{ id: string }>([], dataProviderKey);
  const inAppNavItemsDP = useArrayDataProvider<GbuInAppNavigationItems>(IN_APP_NAV_ITEMS, dataProviderKey);
  const [endOpened, setEndOpened] = useState(false);
  const [drawerData, setDrawerData] = useState<ExtendedNetworkFlowDiagramNode>();
  const contextMenuItemsDP = new ArrayDataProvider<string, object[]>(CONTEXT_MENU_ITEMS, dataProviderKey);

  usePage({
    id: 'network-flow-diagram',
    layout: 'edgeToEdge',
  });

  usePageHeader({
    showHeader: false,
  });

  const { searchResultsDp, setSearchResultsDp } = useSmartSearch({
    searchConfig: exampleSearchConfig,
  });

  useMemo(() => {
    const demoData = new NetworkFlowDiagramDemoData();
    listItemsDP.data = demoData.getNetworkFlowDiagramData('json').reduce((acc: ExtendedNetworkFlowDiagramNode[], c) => {
      return acc.concat(c.nodes ?? []);
    }, []);
    setSearchResultsDp(new ListDataProviderView(listItemsDP) as ListDataProviderView<number, unknown, string, unknown>);
  }, [listItemsDP, setSearchResultsDp]);

  /**
   * Handle In App Navigation Item click
   *
   * @param event - onspSelectionAction event
   */
  const handleInAppNavItemsClicked = (event: CustomEvent): void => {
    const id = event.detail.currentId;
    onRouteChange({ id });
  };

  /**
   * map node status to badge status
   *
   * @param status status from node json data
   * @returns BadgeStatus badge status
   */
  const mapStatus = (status): BadgeStatus => {
    let badgeStatus;
    switch (status) {
      case 'warning':
        badgeStatus = BadgeStatus.warning;
        break;
      case 'error':
        badgeStatus = BadgeStatus.danger;
        break;
      default:
        badgeStatus = BadgeStatus.neutral;
        break;
    }
    return badgeStatus;
  };

  return (
    <>
      <GbuVisualSpacePage
        pageTitle="GBU Network Flow Diagram Demo"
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
            <GbuListView data-testid="node-list" aria-label="list of items" data={searchResultsDp} selectionMode={'single'} selectionRequired={false}>
              <template
                slot={'itemTemplate'}
                render={({ data }) => {
                  return (
                    <oj-sp-list-item-template
                      badge={{
                        text: data.status ?? 'normal',
                        status: mapStatus(data.status ?? 'normal'),
                        style: BadgeStyle.strong,
                        position: BadgePosition.leading,
                      }}
                      columns={[{ primaryText: data.title, secondaryText: data.subtitle }]}
                      primaryAction={{
                        label: 'Open Drawer',
                        icon: 'oj-ux-ico-drawer',
                        display: 'on',
                      }}
                      onspPrimaryAction={() => {
                        setDrawerData(data);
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
              <h4>{drawerData?.title}</h4>
              <GbuLabel>Key: {drawerData?.subtitle}</GbuLabel>
              <hr />
              <p class="oj-sm-padding-4x-top">{drawerData?.statusText}</p>
              {drawerData?.contextualInformation?.map((data, index) => (
                <div key={drawerData.id + index}>
                  <div class="oj-sm-padding-3x-top demo-page-font-color">{data.label}:</div>
                  <span class="demo-page-font-style">{data.value}</span>
                </div>
              ))}
            </GbuGeneralDrawer>
          </>
        }
      >
        <NetworkFlowDiagram />
      </GbuVisualSpacePage>
      <GbuInAppNavigation
        visible={true}
        navigationData={inAppNavItemsDP}
        selection={'network-flow-diagram'}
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
      <DemoPage />
    </SmartSearchPageProvider>
  );
}
