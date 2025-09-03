import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useConfiguration,
  useGbuMetadataService,
  SmartSearchPageProvider,
  JsonSearchConfigDynamicProvider,
  useMessage,
} from '@gbu/rapid-providers';
import { GbuDataAuthoringPage } from '@gbu/rapid-pages';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import BufferingDataProvider from 'ojs/ojbufferingdataprovider';
import type { PageGroup, PageInfo } from 'oj-sp/data-authoring-page/data-authoring-page-types';
import { GbuSmartSearch } from '@gbu/rapid-components';
import { GbuScoreboardMetricCard } from '@gbu/rapid-components';
import { useState, useEffect, useMemo, useCallback, useRef } from 'preact/hooks';
import type { ContentInfo } from 'oj-sp/internal-resources/components/dynamic-component/DynamicComponentTypes';
import { configurationDefaults } from '../../../constants/configuration';
import type { GridDataMockService, gridDataType } from '../ConfigurationDrawer/assets/ConfigurationDrawer.const';
import type { Message } from '@gbu/rapid-models';
import './DataAuthoringPage.css';
import { ConfigPanel } from './ConfigPanel';
import { DashboardPanel } from './DashboardPanel';
import type { DisplayedInfo } from 'oj-sp/internal-resources/components/dynamic-component/DynamicComponent';

const dataProviderKey = { keyAttributes: 'id' };

/**
 *  Data type from MetaDataService
 */
export type DataAuthoringPageResponseData = {
  CONTEXT_ITEMS: object[];
  PAGES: PageInfo[];
  PAGE_GROUPS: PageGroup[];
  LIBRARY_CONTENT_INFO: ContentInfo[];
};

/**
 * Selected KPI or VIS Item Type
 */
export type SelectedItemType = {
  id: string;
  type: string;
};

/**
 *  Example DataAuthoring page for RAPID applications.
 *
 *  @returns JSX for the DataAuthoring page.
 */
export const DataAuthoringPage: FunctionalComponent = () => {
  const [toastMessage, setToastMessage] = useState<Message[]>([]);
  usePageHeader({
    showHeader: false,
  });

  usePage({
    id: 'data-authoring-page',
    layout: 'edgeToEdge',
    pillar: 'default',
  });

  useMessage({
    messages: toastMessage,
    setMessages: setToastMessage,
  });

  const [metadata, setMetadata] = useState<DataAuthoringPageResponseData | undefined>();
  const [editLayoutMode, setEditLayoutMode] = useState<boolean>(false);
  const [gridDataItems, setGridDataItems] = useState<gridDataType[]>([]);
  const [chartData, setChartData] = useState();

  const configuration = useConfiguration(configurationDefaults);
  const { getMetadata } = useGbuMetadataService();

  const [pages, setPages] = useState<PageInfo[]>(metadata?.PAGES ?? []);
  const [pageGroups, setPageGroups] = useState<PageGroup[]>(metadata?.PAGE_GROUPS ?? []);

  const [pagesProvider, setPagesProvider] = useState<BufferingDataProvider<string, PageInfo> | undefined>();
  const [pageGroupProvider, setPageGroupProvider] = useState<BufferingDataProvider<string, PageGroup> | undefined>();

  const [selectedItem, setSelectedItem] = useState<SelectedItemType | undefined>();
  const [selectedPageInfo, setSelectedPageInfo] = useState<PageInfo | undefined>();
  const initialData = useRef<PageInfo>();

  const cardTemplate = useMemo(() => {
    /**
     * card template function
     *
     * @param card card data
     * @returns vnode for card
     */
    const cardTemplateFunc = (card): VNode => {
      let cardComponent: VNode = <></>;
      {
        card.data.trendChart?.data
          ? (cardComponent = (
              <GbuScoreboardMetricCard
                cardTitle={card.data.title}
                badge={{
                  status: card.data.badge.status,
                  text: card.data.badge.text,
                }}
                metricText={card.data.metric}
                metaText={card.data.meta}
                trendChartTitle={card.data.trendChartTitle}
                trendColor={card.data.trendColor}
                trendChart={{
                  type: card.data.trendChart.type,
                  data: new ArrayDataProvider(card.data.trendChart.data, { keyAttributes: 'id' }),
                  valueField: card.data.trendChart.valueField,
                }}
                periodChangeIndicator={{
                  value: card.data.periodChangeIndicator.value,
                  comparisonPeriod: card.data.periodChangeIndicator.comparisonPeriod,
                }}
              />
            ))
          : (cardComponent = (
              <GbuScoreboardMetricCard
                cardTitle={card.data.title}
                badge={{
                  status: card.data.badge.status,
                  text: card.data.badge.text,
                }}
                metricText={card.data.metric}
                metaText={card.data.meta}
              />
            ));
      }
      return cardComponent;
    };
    return cardTemplateFunc;
  }, []);

  const panelTemplate = useMemo(() => {
    /**
     * panel template function
     *
     * @param panelData panel data
     * @returns vnode for panel
     */
    const panelTemplateFunc = (panelData): VNode => {
      return <DashboardPanel panelData={panelData} gridDataItems={gridDataItems} chartData={chartData} />;
    };
    return panelTemplateFunc;
  }, [gridDataItems, chartData]);

  const searchTemplate = useMemo(() => {
    /**
     * searchTemplateFunc
     *
     * @param search search data
     * @returns vnode for search
     */
    const searchTemplateFunc = (search): VNode => {
      return (
        <GbuSmartSearch
          askHint={search.askHint}
          searchConfigProvider={new JsonSearchConfigDynamicProvider({}, search.config)}
          searchContext={search.context}
        />
      );
    };
    return searchTemplateFunc;
  }, []);

  const configPanel = useMemo(() => {
    return selectedItem ? <ConfigPanel {...{ selectedItem, selectedPageInfo, setSelectedItem, pagesProvider }} /> : <></>;
  }, [selectedItem, selectedPageInfo, setSelectedItem, pagesProvider]);

  useEffect(() => {
    (async () => {
      try {
        const metadata = await getMetadata<DataAuthoringPageResponseData>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.DATA_AUTHORING_PAGE_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        const gridDataMockServiceResponse = await getMetadata<GridDataMockService<gridDataType>>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.CONFIGURATION_DRAWER_PAGE_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        const items = gridDataMockServiceResponse.items;
        setGridDataItems(items);

        const chartDataResponse = await getMetadata<{ data }>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.DATA_AUTHORING_PAGE_CHART_DATA_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        setChartData(chartDataResponse.data);

        setMetadata(metadata);
        setPages(metadata.PAGES);
        setPageGroups(metadata.PAGE_GROUPS);
      } catch (error) {
        console.warn(error);
      }
    })();
  }, [configuration, getMetadata]);

  useEffect(() => {
    if (pages.length > 0) {
      setPagesProvider(new BufferingDataProvider(new ArrayDataProvider<string, PageInfo>(pages, dataProviderKey)));
    }
  }, [pages]);

  useEffect(() => {
    if (pageGroups.length > 0) {
      setPageGroupProvider(new BufferingDataProvider(new ArrayDataProvider<string, PageGroup>(pageGroups, dataProviderKey)));
    }
  }, [pageGroups]);

  const handlePageInfoModified = useCallback(
    (event: CustomEvent): void => {
      const page = event.detail.pageInfo;
      const pageId = page.id;
      if (editLayoutMode) {
        switch (event.detail.type) {
          case 'update':
            pagesProvider?.updateItem({ data: page, metadata: { key: pageId } });
            break;
          case 'add':
            pagesProvider?.addItem({ data: page, metadata: { key: pageId } });
            break;
          case 'remove':
            pagesProvider?.removeItem({ data: page, metadata: { key: pageId } });
            break;
        }
      } else {
        if (event.detail.type === 'update') {
          const pagesData = [...pages];
          const index = pagesData.findIndex((page) => page.id == pageId);
          pagesData[index] = page;
          setPages(pagesData);
        }
        if (event.detail.type === 'add') {
          pagesProvider?.addItem({ data: page, metadata: { key: pageId } });
        }
      }
    },
    [pagesProvider, pages, setPages, editLayoutMode]
  );

  const handlePageGroupModified = useCallback(
    (event: CustomEvent): void => {
      const pageGroup = event.detail.pageGroup;
      const pageGroupId = pageGroup.id;
      const pageGroupIndex = pageGroups.findIndex((pageGroup) => pageGroup.id === pageGroupId);
      if (editLayoutMode) {
        switch (event.detail.type) {
          case 'update':
            pageGroupProvider?.updateItem({ data: pageGroup, metadata: { key: pageGroupId } });
            break;
        }
      } else {
        switch (event.detail.type) {
          case 'update':
            pageGroups[pageGroupIndex].pages = pageGroup.pages;
            setPageGroups([...pageGroups]);
            break;
        }
      }
    },
    [pageGroupProvider, pageGroups, editLayoutMode]
  );

  const handleSubmit = useCallback(() => {
    const pagesActions = pagesProvider?.getSubmittableItems();
    const pageGroupsActions = pageGroupProvider?.getSubmittableItems();
    pagesActions?.forEach((action) => {
      pagesProvider?.setItemStatus(action, 'submitting');
      const operation = action.operation;
      const key = action.item.metadata.key;
      const pageIndex = pages.findIndex((page) => page.id === key);
      const data = action.item.data as PageInfo;
      switch (operation) {
        case 'update':
          pages[pageIndex] = data;
          break;
        case 'add':
          pages.push(data);
          break;
      }
      pagesProvider?.setItemStatus(action, 'submitted');
    });

    pageGroupsActions?.forEach((action) => {
      pageGroupProvider?.setItemStatus(action, 'submitting');
      const operation = action.operation;
      const key = action.item.metadata.key;
      const pageGroupIndex = pageGroups.findIndex((pageGroup) => pageGroup.id === key);
      const data = action.item.data;
      switch (operation) {
        case 'update':
          pageGroups[pageGroupIndex].pages = data ? data.pages : [];
          break;
      }
      pageGroupProvider?.setItemStatus(action, 'submitted');
    });
    setToastMessage([
      {
        id: 'SubmitAction',
        severity: 'confirmation',
        summary: 'Submit action triggered',
        autoTimeout: 5000,
      },
    ]);
  }, [pagesProvider, pageGroupProvider, pageGroups, pages, setToastMessage]);

  const handleCancel = useCallback(
    (event) => {
      console.log(event);
      if (selectedPageInfo?.panels) {
        selectedPageInfo.panels = initialData.current?.panels as DisplayedInfo[];
        pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
      }

      if (selectedPageInfo?.cards) {
        selectedPageInfo.cards = initialData.current?.cards as DisplayedInfo[];
        pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
      }

      const pagesActions = pagesProvider?.getSubmittableItems();
      if (pagesActions?.find((action) => action.operation === 'add')) {
        pagesProvider?.resetAllUnsubmittedItems();
      }
      pageGroupProvider?.resetAllUnsubmittedItems();
    },
    [selectedPageInfo, pagesProvider, pageGroupProvider]
  );

  return metadata && pagesProvider && pageGroupProvider ? (
    <SmartSearchPageProvider>
      <GbuDataAuthoringPage
        id="dataAuthoringPage"
        pageTitle="Production Scenario"
        displayOptions={{ editLayout: 'on' }}
        primaryAction={{
          label: 'Primary Action',
          display: 'on',
        }}
        selectContext={{
          data: new ArrayDataProvider<string, object[]>(metadata.CONTEXT_ITEMS, dataProviderKey),
        }}
        selectContextValue={'northAmerica'}
        editLayoutMode={editLayoutMode}
        pagesData={pagesProvider}
        pageGroupsData={pageGroupProvider}
        contentLibraryData={new ArrayDataProvider<string, ContentInfo>(metadata.LIBRARY_CONTENT_INFO, dataProviderKey)}
        selectedPage="page1"
        selectedPageGroup="pageGroup1"
        cardTemplate={cardTemplate}
        panelTemplate={panelTemplate}
        searchTemplate={searchTemplate}
        selectedItem={selectedItem}
        onselectedItemChanged={(event) => {
          const item = event.detail.value as unknown as SelectedItemType;
          setSelectedItem(item);
        }}
        onselectedPageInfoChanged={(event) => {
          setSelectedPageInfo(event.detail.value);
        }}
        onselectedPageGroupChanged={(group) => {
          console.log(group);
        }}
        configuration={configPanel}
        oneditLayoutModeChanged={(event) => {
          setEditLayoutMode(!!event.detail.value);
          if (event.detail.value && selectedPageInfo) {
            initialData.current = JSON.parse(JSON.stringify(selectedPageInfo));
          }
        }}
        onspPageInfoModified={handlePageInfoModified}
        onspPageGroupModified={handlePageGroupModified}
        onspSubmit={handleSubmit}
        onspCancel={handleCancel}
        onspPrimaryAction={() => {
          setToastMessage([
            {
              id: 'PrimaryAction',
              severity: 'confirmation',
              summary: 'Primary action triggered',
              autoTimeout: 5000,
            },
          ]);
        }}
      />
    </SmartSearchPageProvider>
  ) : (
    <></>
  );
};

export default DataAuthoringPage;
