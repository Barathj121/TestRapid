import type { FunctionalComponent, VNode } from 'preact';
import {
  useConfiguration,
  useGbuMetadataService,
  usePage,
  usePageHeader,
  useTranslations,
  useEmptyState,
  useSmartSearch,
  SmartSearchPageProvider,
} from '@gbu/rapid-providers';
import { ActionDisplay, GbuDashboardLandingPage, type KpiItem, KpiSelectionMode } from '@gbu/rapid-pages';
import type { TranslationConfig } from '@gbu/rapid-models';
import { getSoftwareKpiLayout } from './SoftwareTemplate';
import { useCallback, useEffect, useState } from 'preact/hooks';
import { configurationDefaults } from '../../../constants/configuration';
import type { BundleType as DashboardTranslations } from './resources/nls/dashboard-i18n';
import { CONTEXTUAL_INFO } from './assets/Dashboard.const';
import type { ChartData, DashboardData, Sale, SalesByRegion } from './types';
import 'css!./Dashboard.css';
import { getElectronicsKpiLayout } from './ElectronicsTemplate';
import { getInventoryLevelsKpiLayout } from './InventoryLevelsTemplate';
import { getTransportationKpiLayout } from './TransportationTemplate';
import { getEmptyContentKpiLayout } from './EmptyContentTemplate';
import { GbuSmartSearch } from '@gbu/rapid-components';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { dashboardSearchConfig } from './assets/dashboardSearchConfig.const';
import { flatten } from './utils/flatten';

const translationConfig: TranslationConfig<DashboardTranslations> = {
  /**
   * function containing dynamic import for supported locales file
   *
   * @returns supported locales
   */
  fetchSupportedLocales: () => import('./resources/nls/supportedLocales'),
  /**
   * function containing dynamic import for preferred language translation file with localized strings
   *
   * @param lang preferred language to use
   * @returns preferred language translation file
   */
  fetchLanguageTranslations: (lang: 'en-us' | 'es-MX') => import(`./resources/nls/${lang}/dashboard-i18n`),

  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('./resources/nls/dashboard-i18n'),
};

/**
 *  Data type from MetaDataService
 */
export type DashboardResponseData = {
  data: KpiItem[] | Record<string, ChartData[]>;
};

const contextItems = [
  {
    name: 'context1',
    value: 'Context 1',
  },
  {
    name: 'context2',
    value: 'Context 2',
  },
];

/**
 *  Example dashboard page for RAPID applications.
 *
 *  @returns JSX for the dashboard page.
 */
const Dashboard: FunctionalComponent = () => {
  const { translations, loading } = useTranslations<DashboardTranslations>(translationConfig);
  const [secondaryActionsLabel, setSecondaryActionsLabel] = useState('No Action Selected');
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [kpis, setKpis] = useState<KpiItem[]>([]);
  const [selectedKpi, setSelectedKpi] = useState('');
  const [responses, setResponses] = useState<DashboardResponseData[]>();
  const [selectedContext, setSelectedContext] = useState<string>('context1');

  const onKpiClick = useCallback((kpi: KpiItem) => {
    setSelectedKpi(kpi.id);
  }, []);

  const isKpiSelectable = useCallback((kpi: KpiItem) => {
    return kpi.layouts.length > 0 && !!kpi.layouts[0].content;
  }, []);

  const selectContextChanged = useCallback((event: CustomEvent) => {
    const selectedContext = event.detail.value;
    setSelectedContext(selectedContext);
  }, []);

  usePage({
    id: 'dashboard',
    layout: 'fullWidth',
  });

  usePageHeader({
    showHeader: false,
  });

  const { searchResultsDp, setSearchResultsDp, setAutocompleteDp } = useSmartSearch({
    searchConfig: dashboardSearchConfig,
    autocompleteKeys: ['OrderNumber'],
  });

  const { showEmptyState } = useEmptyState();

  useEffect(() => {
    (async () => {
      try {
        const documentIds = [`${configuration.KPIS_DOCUMENT_ID}`, `${configuration.DASHBOARD_DATA_DOCUMENT_ID}`];
        const responses = await Promise.all(
          documentIds.map(
            async (documentId) =>
              await getMetadata<DashboardResponseData>({
                endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
                documentId,
                partnerId: configuration.USER_PARTNER_ID,
                userId: configuration.USER_ID,
                tenantId: configuration.USER_TENANT_ID,
                userRoles: configuration.USER_ROLES,
              })
          )
        );
        setResponses(responses);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
    })();
  }, [configuration, getMetadata, showEmptyState]);

  useEffect(() => {
    if (!responses) return;
    const [, dashboardData] = responses.map((responses) => responses.data) as [Array<KpiItem>, DashboardData];
    const sales = dashboardData.sales.map(flatten) as Array<Sale>;
    setSearchResultsDp(new ListDataProviderView(new ArrayDataProvider(sales)));
    setAutocompleteDp(
      new ListDataProviderView(
        new ArrayDataProvider(
          sales.map((item) => {
            const key = `${item.OrderNumber}`;
            return {
              key,
              keyToLower: key.toLowerCase(),
            };
          })
        )
      )
    );
  }, [responses, setSearchResultsDp, setAutocompleteDp]);

  useEffect(() => {
    if (!responses) return;
    const [kpiItems, dashboardData] = responses.map((responses) => responses.data) as [Array<KpiItem>, DashboardData];
    const charts = dashboardData.charts as Record<string, Array<ChartData>>;
    const salesByRegion = dashboardData.treemap as Array<SalesByRegion>;

    const kpis = structuredClone(kpiItems);
    kpis[0].layouts = getInventoryLevelsKpiLayout(
      dashboardData.charts.graph,
      dashboardData.charts.inventoryLineChart,
      charts.pieChart,
      charts.bubbleChart
    );

    if (searchResultsDp) {
      kpis[1].layouts = getSoftwareKpiLayout(charts.lineChart, charts.pieChart, searchResultsDp);
      kpis[2].layouts = getTransportationKpiLayout(searchResultsDp, charts.pieChart);
      kpis[3].layouts = getElectronicsKpiLayout(salesByRegion);
      if (selectedContext === 'context1') {
        kpis[4].layouts = getEmptyContentKpiLayout();
      } else {
        kpis.pop();
      }
      setKpis(kpis);
      setSelectedKpi(kpis[0].id);
    }
  }, [searchResultsDp, responses, selectedContext]);

  return !loading && kpis.length !== 0 ? (
    <GbuDashboardLandingPage
      pageTitle={'Dashboard'}
      pageSubtitle={'Landing demo page'}
      badge={{
        text: 'Success',
        status: 'success',
      }}
      displayOptions={{
        inFlowBack: false,
        contextualInfoLabel: true,
      }}
      timestamp={new Date().toISOString()}
      contextualInfo={CONTEXTUAL_INFO}
      selectContext={{
        data: new ArrayDataProvider(contextItems, { keyAttributes: 'name' }),
        labelHint: 'Context Switcher Test',
        itemText: 'value' as string,
      }}
      onselectContextValueChanged={selectContextChanged}
      secondaryActions={[
        { label: 'First Action', id: '1' },
        { label: 'Second Action', id: '2' },
      ]}
      secondaryActionsLabel={secondaryActionsLabel}
      onspSecondaryAction={(ctx: CustomEvent) => {
        setSecondaryActionsLabel(ctx.detail.secondaryItem === '1' ? 'First Action' : 'Second Action');
      }}
      primaryAction={{ label: 'Primary', disabled: false, display: ActionDisplay.On }}
      isKpiSelectable={isKpiSelectable}
      kpis={kpis}
      onKpiClick={onKpiClick}
      selectedKpi={selectedKpi}
      landingId={'fld-dashboard-landing'}
      translations={{
        layoutMessage: translations.layoutMessage(),
      }}
      kpiSelectionMode={KpiSelectionMode.Single}
      search={<GbuSmartSearch askHint="Search" />}
    />
  ) : (
    <>Loading ...</>
  );
};

/**
 * Wrapper for adding providers.
 *
 * @returns VNode The wrapped page in providers.
 */
export default function DashboardPageWithProvider(): VNode {
  return (
    <SmartSearchPageProvider>
      <Dashboard />
    </SmartSearchPageProvider>
  );
}
