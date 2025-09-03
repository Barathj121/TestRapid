import type { FunctionalComponent } from 'preact';
import { useRef, useState } from 'preact/hooks';
import { useArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuDrawerPopup, GbuGeneralDrawer, GbuMessagesToast, type GbuMessagesToastProps, GbuTabBar } from '@gbu/rapid-components';
import 'ojs/ojdrawerpopup';
import 'ojs/ojswitcher';
import type { VerticalDrawerState, NextItem, PreviousItem } from 'oj-sp/internal-resources/components/drawer-common/drawer-template-types';

/**
 * Data type for navigation
 */
type FlowInfo = {
  flowId: string;
  nextStep?: NextItem;
  previousStep?: PreviousItem;
};

const TAB_DETAIL_1 = 'general-drawer-template-detail-1';
const TAB_DETAIL_2 = 'general-drawer-template-detail-2';
const TAB_DETAIL_3 = 'general-drawer-template-detail-3';
/**
 *  Demo page for general drawer template.
 *
 *  @returns JSX for the demo page.
 */
export const GeneralDrawerTemplate: FunctionalComponent = () => {
  const toastMessageRef = useRef<HTMLElement & GbuMessagesToastProps>(null);

  const flowList: FlowInfo[] = [
    {
      flowId: TAB_DETAIL_1,
      nextStep: {
        display: 'on',
        id: TAB_DETAIL_2,
        label: 'Next',
      },
      previousStep: {
        display: 'disabled',
        id: '',
        label: '',
      },
    },
    {
      flowId: TAB_DETAIL_2,
      nextStep: {
        display: 'on',
        id: TAB_DETAIL_3,
        label: 'Next',
      },
      previousStep: {
        display: 'on',
        id: TAB_DETAIL_1,
        label: 'Previous',
      },
    },
    {
      flowId: TAB_DETAIL_3,
      nextStep: {
        display: 'disabled',
        id: '',
        label: '',
      },
      previousStep: {
        display: 'on',
        id: TAB_DETAIL_2,
        label: 'Previous',
      },
    },
  ];
  const [currentDrawerState, setCurrentDrawerState] = useState<VerticalDrawerState>('closed');
  const [currentTab, setCurrentTab] = useState(TAB_DETAIL_1);
  const [currentItem, setCurrentItem] = useState<FlowInfo | undefined>(flowList[0]);

  /**
   * open the drawer
   */
  const openDrawer = (): void => {
    setCurrentDrawerState('auto');
  };

  usePageHeader({
    showHeader: true,
    pageTitle: 'General Drawer Template Demo',
    pageSubtitle: 'Page Header Demo Subtitle',
    avatar: {
      src: '',
      initials: 'TE',
    },
    timestamp: new Date().toISOString(),
    displayOptions: {
      goToParent: true,
      contextualInfoLabel: false,
      inFlowBack: false,
      mobileMenu: true,
    },
    // The contextual info is a label-value description list located in the header.
    contextualInfo: [
      { label: 'Business Unit', value: 'Vision Operations' },
      { label: 'Preparer Id', value: '100.100.004.256.766' },
      { label: 'Requisitioning BUId', value: '204' },
      { label: 'Status', value: 'In Process' },
    ],

    primaryAction: {
      label: 'Open Drawer',
      disabled: false,
      display: 'on',
    },

    onspPrimaryAction: openDrawer,

    selectContextValue: 'first',
  });

  usePage({
    mode: 'light',
    theme: 'lilac',
    overrideGlobalSplitBackgroundPosition: 150,
    id: 'basic',
    layout: 'fixedWidth',
  });

  const items = [
    {
      label: 'Group 1',
      key: TAB_DETAIL_1,
    },
    {
      label: 'Group 2',
      key: TAB_DETAIL_2,
    },
    {
      label: 'Group 3',
      key: TAB_DETAIL_3,
    },
  ];

  const tabItemsADP = useArrayDataProvider(items, { keyAttributes: 'key' });
  /**
   * close action handler
   */
  const onCloseAction = (): void => {
    setCurrentDrawerState('closed');
  };
  /**
   * tab selection change handler
   *
   * @param event tab selection event
   */
  const onTabSelectionChanged = (event): void => {
    setCurrentTab(event.detail.value);
    const current = flowList.find((i) => i.flowId == event.detail.value);
    setCurrentItem(current);
  };
  /**
   * navigation handler
   *
   * @param event navigation event
   */
  const onNavigationAction = (event): void => {
    setCurrentTab(event.detail.id);
    const current = flowList.find((i) => i.flowId == event.detail.id);
    setCurrentItem(current);
  };

  return (
    <div class={'oj-bg-body oj-gbu-example-global'}>
      <GbuDrawerPopup
        edge="end"
        modality="modal"
        close-gesture="none"
        opened={currentDrawerState !== 'closed'}
        auto-dismiss="none"
        aria-label="process title drawer popup"
      >
        <GbuGeneralDrawer
          id="general-drawer-popup"
          avatar={{
            initials: 'TC',
            src: '',
          }}
          class={'oj-sp-general-drawer-template-full-width'}
          drawerSize={'sm'}
          drawerTitle="Drawer title"
          drawerSubtitle="Drawer subtitle Lerm ipsum dolor sit amet, consectetur dolore magna aliqua."
          displayOptions={{ maximize: 'off', header: 'auto' }}
          nextItem={currentItem?.nextStep}
          previousItem={currentItem?.previousStep}
          onspPrevious={onNavigationAction}
          onspNext={onNavigationAction}
          onspClose={onCloseAction}
          drawerState={currentDrawerState}
        >
          <GbuTabBar
            slot="header"
            data={tabItemsADP}
            selection={currentTab}
            label-hint="Drawer Tabs"
            class="oj-flex-item oj-sm-12 oj-sm-condense"
            edge="top"
            oncurrentItemChanged={onTabSelectionChanged}
          >
            <template
              slot="itemTemplate"
              render={(item) => (
                <li>
                  <a href="#/general-drawer-template">
                    <div>{item.data.label}</div>
                  </a>
                </li>
              )}
            />
          </GbuTabBar>
          <oj-switcher value={currentTab}>
            <div slot={TAB_DETAIL_1}>
              <div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
                  in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>
            <div slot={TAB_DETAIL_2}>
              <div>Drawer Template Subflow 2</div>
            </div>
            <div slot={TAB_DETAIL_3}>
              <div>Drawer Template Subflow 3</div>
            </div>
          </oj-switcher>
        </GbuGeneralDrawer>
      </GbuDrawerPopup>
      <GbuMessagesToast ref={toastMessageRef} primaryText={'Process completed'} displayMode="mixed" />
    </div>
  );
};

export default GeneralDrawerTemplate;
