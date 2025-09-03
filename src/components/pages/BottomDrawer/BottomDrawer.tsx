import {
  GbuBottomDrawerTemplate,
  GbuCInputText,
  GbuCTextArea,
  GbuDrawerPopup,
  GbuFormLayout,
  GbuLabel,
  GbuLabelValue,
  GbuListItemLayout,
  GbuListView,
  GbuNBox,
  GbuNBoxNode,
  GbuOption,
  GbuRadioset,
  GbuSelectSingle,
  GbuTabBar,
  GbuTable,
} from '@gbu/rapid-components';
import {
  useArrayDataProvider,
  useConfiguration,
  useDrawer,
  useGbuMetadataService,
  useMutableArrayDataProvider,
  usePage,
  usePageHeader,
} from '@gbu/rapid-providers';
import { useState, useCallback, useMemo } from 'preact/hooks';
import type { FunctionalComponent } from 'preact';
import { configurationDefaults } from '../../../constants/configuration';
import './BottomDrawer.css';
import type { DepartmentsEmployee, DrawerState, Products, Purchases, Requisitions } from './BottomDrawerData';

/**
 *  Example bottom drawer page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const BottomDrawer: FunctionalComponent = () => {
  const [drawerState, setDrawerState] = useState<DrawerState>('closed');
  const { setBottomOpened, bottomOpened } = useDrawer();
  const tabData = [
    { name: 'Requisitions', id: 'requisitions' },
    { name: 'Purchases', id: 'purchases' },
    { name: 'Products', id: 'products' },
    { name: 'Departments', id: 'departments' },
  ];
  const tabItemData = useArrayDataProvider(tabData, { keyAttributes: 'id' });
  const [tabSelection, setTabSelection] = useState('requisitions');
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const key = {
    keyAttributes: 'requisition',
  };
  const departmentsKey = {
    keyAttributes: 'name',
  };
  const [requisitionsData, setRequisitionsData] = useState<Requisitions[]>([]);
  const [purchasesData, setPurchasesData] = useState<Purchases[]>([]);
  const [columnData] = useState([
    {
      headerText: 'Requisition',
      field: 'requisition',
      id: 'requisition',
    },
    {
      headerText: 'Header',
      field: 'requisitionHeaderId',
      id: 'requisitionHeaderId',
    },
    {
      headerText: 'Email',
      field: 'email',
      id: 'email',
    },
    {
      headerText: 'Status',
      field: 'status',
      id: 'status',
    },
  ]);
  const requisitionsDataProvider = useMutableArrayDataProvider<Requisitions>([], key);
  const purchasesDataProvider = useMutableArrayDataProvider<Purchases>([]);
  const [productsData, setProductsData] = useState<Products>();
  const productItem = [
    { value: 'AS4751100Y', label: 'AS4751100' },
    { value: 'AS4751101', label: 'AS4751101' },
  ];
  const subinventory = [
    { value: 'Completed', label: 'Completed' },
    { value: 'Pending', label: 'Pending' },
  ];
  const structure = [{ value: 'Production', label: 'Production' }];
  const name = [{ value: 'Main', label: 'Main' }];
  const prodPriority = [
    { value: '0', label: '0' },
    { value: '1', label: '1' },
    { value: '2', label: '2' },
  ];
  const selectSingleKey = {
    keyAttributes: 'value',
  };
  const productItemDP = useArrayDataProvider(productItem, selectSingleKey);
  const subInventoryDP = useArrayDataProvider(subinventory, selectSingleKey);
  const structureDP = useArrayDataProvider(structure, selectSingleKey);
  const nameDP = useArrayDataProvider(name, selectSingleKey);
  const prodPriorityDP = useArrayDataProvider(prodPriority, selectSingleKey);
  const [departmentsData, setDepartmentsData] = useState<DepartmentsEmployee[]>([]);
  const departmentsDP = useMutableArrayDataProvider<DepartmentsEmployee>([], departmentsKey);
  const [departmentsRows, setDepartmentsRows] = useState([]);
  const [departmentsColumns, setDepartmentsColumns] = useState([]);
  const [departmentsCells, setDepartmentsCells] = useState([]);
  const [departmentsStyleDefaults, setDepartmentsStyleDefaults] = useState({});

  /**
   * open the bottom drawer
   */
  const openDrawer = (): void => {
    setDrawerState('auto');
    setBottomOpened(true);
  };

  const onDrawerStateChangedHandler = useCallback(
    (ev) => {
      if (ev.detail.value == 'maximized') {
        setDrawerState('maximized');
      } else if (ev.detail.value == 'auto') {
        setDrawerState('auto');
      } else if (ev.detail.value == 'closed') {
        setDrawerState('closed');
        setBottomOpened(false);
      }
    },
    [setBottomOpened]
  );

  usePageHeader({
    showHeader: true,
    pageTitle: 'Bottom Drawer Demo',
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
    primaryAction: {
      label: 'Open Drawer',
      disabled: false,
      display: 'on',
    },
    onspPrimaryAction: openDrawer,
  }),
    usePage({
      mode: 'light',
      theme: 'lilac',
      overrideGlobalSplitBackgroundPosition: 150,
      id: 'basic',
      layout: 'fixedWidth',
    });

  const tabSelectionHandler = useCallback((event) => {
    setTabSelection(event.detail.value);
  }, []);
  const fetchData = useCallback(
    async (tab) => {
      let data;
      let response;
      try {
        switch (tab) {
          case 'requisitions': {
            data = await getMetadata({
              endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
              documentId: configuration.REQUISITIONS_ID_MOCK,
              partnerId: configuration.USER_PARTNER_ID,
              userId: configuration.USER_ID,
              tenantId: configuration.USER_TENANT_ID,
              userRoles: configuration.USER_ROLES,
            });
            response = [];
            data.items.map((element) => {
              response.push({ requisition: element.Requisition, description: element.Description });
            });
            return response;
          }
          case 'purchases': {
            data = await getMetadata({
              endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
              documentId: configuration.REQUISITIONS_ID_MOCK,
              partnerId: configuration.USER_PARTNER_ID,
              userId: configuration.USER_ID,
              tenantId: configuration.USER_TENANT_ID,
              userRoles: configuration.USER_ROLES,
            });
            response = [];
            data.items.map((element) => {
              response.push({
                requisition: element.Requisition,
                requisitionHeaderId: element.RequisitionHeaderId,
                email: element.PreparerEmail,
                status: element.DocumentStatus,
              });
            });
            return response;
          }
          case 'products': {
            data = await getMetadata({
              endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
              documentId: configuration.PRODUCTS_MOCK,
              partnerId: configuration.USER_PARTNER_ID,
              userId: configuration.USER_ID,
              tenantId: configuration.USER_TENANT_ID,
              userRoles: configuration.USER_ROLES,
            });
            response = {
              requisitioningBU: data.RequisitioningBU,
              preparerId: data.PreparerId,
              approvedById: data.ApprovedById,
              currency: data.FunctionalCurrencyCode,
              description: data.Description,
            };
            return response;
          }
          default: {
            data = await getMetadata({
              endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
              documentId: configuration.DEPARTMENTS_MOCK,
              partnerId: configuration.USER_PARTNER_ID,
              userId: configuration.USER_ID,
              tenantId: configuration.USER_TENANT_ID,
              userRoles: configuration.USER_ROLES,
            });
            response = {
              data: data.variables.nboxDP.defaultValue.data,
              rows: data.variables.nboxRows.defaultValue,
              columns: data.variables.nboxColumns.defaultValue,
              cells: data.variables.nboxCells.defaultValue,
              style: data.variables.nboxStyleDefaults.defaultValue,
            };

            return response;
          }
        }
      } catch (error) {
        console.warn(error instanceof Error ? error.message : error);
        return;
      }
    },
    [configuration, getMetadata]
  );

  const renderRequisitions = useCallback(async () => {
    if (requisitionsData.length == 0) {
      const data = await fetchData('requisitions');
      setRequisitionsData(data);
      requisitionsDataProvider.data = data as Requisitions[];
    }
  }, [fetchData, requisitionsData, requisitionsDataProvider]);

  const renderPurchases = useMemo(async () => {
    if (purchasesData.length == 0) {
      const data = await fetchData('purchases');
      setPurchasesData(data);
      purchasesDataProvider.data = data as Purchases[];
    }
  }, [fetchData, purchasesData, purchasesDataProvider]);

  const renderProducts = useMemo(async () => {
    if (productsData == undefined) {
      const data = await fetchData('products');
      setProductsData(data);
    }
  }, [fetchData, productsData]);

  const renderDepartments = useMemo(async () => {
    if (departmentsData.length == 0) {
      const data = await fetchData('departments');
      departmentsDP.data = data.data as DepartmentsEmployee[];
      setDepartmentsData(data.data);
      setDepartmentsCells(data.cells);
      setDepartmentsColumns(data.columns);
      setDepartmentsRows(data.rows);
      setDepartmentsStyleDefaults(data.style);
    }
  }, [departmentsDP, departmentsData, fetchData]);

  const renderMainContent = useCallback(() => {
    switch (tabSelection) {
      case 'purchases':
        renderPurchases;
        return <GbuTable data={purchasesDataProvider} columns={columnData} class="demo-full-width" />;

      case 'products':
        renderProducts;
        return (
          <div class="oj-sm-padding-4x demo-content">
            <div class="demo-full-width">
              <GbuFormLayout id="myform" direction="row" maxColumns={4} colspan-wrap="nowrap">
                <GbuLabelValue>
                  <GbuCInputText id="requisitioningBU" label-hint="Requisitioning BU" value={productsData?.requisitioningBU} slot="value" />
                </GbuLabelValue>
                <GbuLabelValue>
                  <GbuCInputText id="preparerId" label-hint="PreparerId" value={productsData?.preparerId} slot="value" />
                </GbuLabelValue>
                <GbuLabelValue>
                  <GbuCInputText id="requisitioningBU" label-hint="ApprovedById" value={productsData?.approvedById} slot="value" />
                </GbuLabelValue>
                <GbuRadioset label-hint="Currency" id="currency" value={productsData?.currency}>
                  <GbuOption value={'USD'}>USD</GbuOption>
                  <GbuOption value={'CAD'}>CAD</GbuOption>
                </GbuRadioset>
              </GbuFormLayout>

              <GbuFormLayout direction="row" maxColumns={4} colspan-wrap="nowrap">
                <GbuLabelValue colspan={4}>
                  <GbuCTextArea
                    placeholder="Please enter the description details."
                    value={productsData?.description}
                    label-hint="Description"
                    rows={6}
                    slot="value"
                  />
                </GbuLabelValue>
              </GbuFormLayout>

              <div class="flex-container">
                <GbuFormLayout direction="row" maxColumns={2} colspan-wrap="nowrap">
                  <div>
                    <GbuLabel>Product</GbuLabel>
                    <GbuFormLayout aria-labelledby="row2grouplabel" label-edge="inside">
                      <GbuSelectSingle label-hint="Item" value={''} data={productItemDP} />
                      <GbuSelectSingle label-hint="Structure" value={''} data={structureDP} />
                      <GbuSelectSingle label-hint="Completion Subinventory" value={''} data={subInventoryDP} />
                      <GbuSelectSingle label-hint="Structure Item Type" value={''} data={subInventoryDP} readonly={true} />
                    </GbuFormLayout>
                  </div>
                  <div>
                    <GbuLabel>Definations</GbuLabel>
                    <GbuFormLayout aria-labelledby="row2grouplabel" label-edge="inside">
                      <GbuSelectSingle label-hint="Name" value={''} data={nameDP} />
                      <GbuCInputText value="Standard" label-hint="Type " />
                      <GbuCInputText value="1" label-hint="Version" />
                      <GbuSelectSingle label-hint="Product Priority" value={''} data={prodPriorityDP} />
                    </GbuFormLayout>
                  </div>
                </GbuFormLayout>
              </div>
            </div>
          </div>
        );

      case 'departments':
        renderDepartments;
        return (
          <>
            <div class="oj-sm-padding-4x oj-lg-padding-6x oj-bg-body">
              <a class="oj-typography-subheading-sm oj-line-clamp-1 oj-sm-margin-4x-bottom">Pamela Hamilton</a>
              <a class="oj-typography-subheading-sm oj-line-clamp-1 oj-sm-margin-4x-bottom oj-link oj-sp-input-email-link oj-typography-body-md">
                sendmail-test-discard@oracle.com
              </a>
            </div>
            <GbuNBox
              animationOnDataChange={'auto'}
              data={departmentsDP}
              columns={departmentsColumns}
              cells={departmentsCells}
              selectionMode={'none'}
              styleDefaults={departmentsStyleDefaults}
              class="oj-dvtbase oj-nbox oj-component-initnode oj-complete"
              role="application"
              aria-label="Data Visualization: 6 Box"
              rows={departmentsRows}
            >
              <template
                slot="nodeTemplate"
                render={(item) => (
                  <GbuNBoxNode
                    label={item.data.name}
                    secondary-label={item.data.position}
                    row={item.data.potential}
                    column={item.data.performance}
                    short-desc={`${item.data.name} - ${item.data.position}`}
                    icon={{ initials: item.data.initials, background: item.data.background }}
                  />
                )}
              />
            </GbuNBox>
          </>
        );
      default: {
        renderRequisitions();
        return (
          <div class="oj-flex">
            <GbuListView
              data={requisitionsDataProvider}
              display={'list'}
              scrollPolicy={'loadMoreOnScroll'}
              scrollPolicyOptions={{ fetchSize: 5, maxCount: requisitionsData.length }}
              selectionRequired={false}
              gridlines={{
                item: 'visible',
              }}
              class="demo-list oj-sm-padding-1x-horizontal oj-listview-item-padding-off setContentHeight demo-full-width"
            >
              <template
                slot="itemTemplate"
                render={({ data }) => {
                  return (
                    <GbuListItemLayout>
                      <div class="oj-typography-body-md oj-typography-semi-bold">{data.requisition}</div>
                      <div class="oj-typography-regular">{data.description}</div>
                    </GbuListItemLayout>
                  );
                }}
              />
            </GbuListView>
          </div>
        );
      }
    }
  }, [
    columnData,
    departmentsCells,
    departmentsColumns,
    departmentsDP,
    departmentsRows,
    departmentsStyleDefaults,
    nameDP,
    prodPriorityDP,
    productItemDP,
    productsData,
    purchasesDataProvider,
    renderDepartments,
    renderProducts,
    renderPurchases,
    renderRequisitions,
    requisitionsData,
    requisitionsDataProvider,
    structureDP,
    subInventoryDP,
    tabSelection,
  ]);

  return (
    <>
      <p class="messagePadding">This page is a sample on how to use the GbuBottomDrawerTemplate within an GbuDrawerPopup.</p>
      <GbuDrawerPopup
        id="bottom-drawer"
        edge="bottom"
        modality="modeless"
        close-gesture="none"
        opened={bottomOpened}
        auto-dismiss="none"
        aria-label="bottom title drawer popup"
        class="oj-sp-bottom-drawer-template-height-provider oj-drawer-bottom"
      >
        <GbuBottomDrawerTemplate
          drawerTitle={'Drawer Title'}
          drawerSubtitle={'Drawer Subtitle'}
          drawerState={drawerState}
          ondrawerStateChanged={onDrawerStateChangedHandler}
          displayOptions={{ drawerMode: 'closable', maximize: 'on', title: 'on' }}
          header={
            <GbuTabBar
              selection={tabSelection}
              data={tabItemData}
              display={'all'}
              edge={'top'}
              layout={'condense'}
              oncurrentItemChanged={tabSelectionHandler}
            >
              <template
                slot="itemTemplate"
                render={(item) => (
                  <li>
                    <a href="#">{item.data.name}</a>
                  </li>
                )}
              />
            </GbuTabBar>
          }
        >
          <div class="bottom-drawer-content">{renderMainContent()}</div>
        </GbuBottomDrawerTemplate>
      </GbuDrawerPopup>
    </>
  );
};

export default BottomDrawer;
