import { getPartialV2Bundle } from '@gbu/rapid-translations';
import type { FunctionalComponent, VNode } from 'preact';
import {
  usePage,
  usePageHeader,
  useTranslations,
  useMutableArrayDataProvider,
  useGbuMetadataService,
  useConfiguration,
  useEmptyState,
} from '@gbu/rapid-providers';
import { useEffect, useState, useCallback } from 'preact/hooks';
import { GbuAddTilesView, GbuDynamicDashboardTile, GbuCMessageBanner } from '@gbu/rapid-components';

import type { GbuAddTilesViewLayoutType, GbuAddTilesViewTileProps, GbuDynamicDashboardTileProps } from '@gbu/rapid-models';
import type { TranslationConfig } from '@gbu/rapid-models';
import * as CustomTiles from './tiles';
import { configurationDefaults } from '../../../constants/configuration';
import type { BundleType as AddTilesViewTranslations } from './resources/nls/add-tiles-view-i18n';
import ArrayListDataProvider from 'ojs/ojarraydataprovider';

const translationConfig: TranslationConfig<AddTilesViewTranslations> = {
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
  fetchLanguageTranslations: (lang: 'en-us' | 'es-MX' | 'fr') => import(`./resources/nls/${lang}/add-tiles-view-i18n`),
  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('./resources/nls/add-tiles-view-i18n'),
};

/**
 *  Data type from MetaDataService
 */
export type TilesResponseData = {
  data: Array<GbuDynamicDashboardTileProps> | GbuAddTilesViewTileProps[] | object;
};
/**
 *  Add Tiles View Page.
 *
 *  @returns JSX for the add tiles view.
 */
export const AddTilesView: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [previewConfig, setPreviewConfig] = useState<Array<GbuDynamicDashboardTileProps>>([]);
  const [previewData, setPreviewData] = useState({});
  const [selectedCount, setSelectedCount] = useState(0);
  const [previewDrawerOpen, setPreviewDrawerOpen] = useState(false);
  const [previewTile, setPreviewTile] = useState<VNode | undefined>();
  const [previewTileConfig, setPreviewTileConfig] = useState<GbuDynamicDashboardTileProps>();
  const [selectedLayout, setSelectedLayout] = useState('card' as GbuAddTilesViewLayoutType);
  const { loading, translations } = useTranslations<AddTilesViewTranslations>(translationConfig);
  const provider = useMutableArrayDataProvider<GbuAddTilesViewTileProps>();

  usePageHeader({
    pageTitle: 'Welcome to GBU JET Foundation',
    showHeader: true,
  });

  usePage({
    id: 'add-tiles-view',
    layout: 'fixedWidth',
  });

  const { showEmptyState } = useEmptyState();

  useEffect(() => {
    (async () => {
      try {
        const documentIds = [
          `${configuration.TILES_DATA_DOCUMENT_ID}`,
          `${configuration.TILES_PREVIEW_CONFIG_DOCUMENT_ID}`,
          `${configuration.TILES_PREVIEW_DATA_DOCUMENT_ID}`,
        ];
        const responses = await Promise.all(
          documentIds.map(
            async (documentId) =>
              await getMetadata<TilesResponseData>({
                endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
                documentId,
                partnerId: configuration.USER_PARTNER_ID,
                userId: configuration.USER_ID,
                tenantId: configuration.USER_TENANT_ID,
                userRoles: configuration.USER_ROLES,
              })
          )
        );
        const [data, previewConfig, previewData] = responses.map((responses) => responses.data) as [
          GbuAddTilesViewTileProps[],
          Array<GbuDynamicDashboardTileProps>,
          object,
        ];
        provider.data = data;
        const selectedCount = provider.data.filter((tile) => tile.selectedState).length;
        setSelectedCount(selectedCount);
        setPreviewConfig(previewConfig);
        setPreviewData(previewData);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
    })();
  }, [configuration, getMetadata, provider, showEmptyState]);

  const onGbuAddTilesViewFavorite = useCallback(
    (event) => {
      provider.data.map((tile) => {
        if (tile.id === event.tileId) {
          tile.favoriteState = !tile.favoriteState;
        }
        return tile;
      });
    },
    [provider]
  );

  const onGbuAddTilesViewSelect = useCallback(
    (event) => {
      provider.data.map((tile) => {
        if (tile.id === event.tileId) {
          tile.selectedState = !tile.selectedState;
          setSelectedCount((count) => (tile.selectedState ? count + 1 : count - 1));
        }
        return tile;
      });
    },
    [provider]
  );

  /**
   * onTilePreviewAction handler
   *
   * @param event will contain data about the tile selected for preview
   */
  const onGbuAddTilesViewPreview = useCallback(
    (event): void => {
      const tileConfig = previewConfig.find((tile) => tile.id === event.tileId);
      if (tileConfig) {
        setPreviewTileConfig(tileConfig);
        const tileData = previewData[event.tileId];

        const previewTile = (
          <GbuDynamicDashboardTile
            {...tileConfig}
            key={tileConfig.id}
            frontContent={() => {
              const content = tileConfig.frontContent.toString();
              const customTile = CustomTiles[content];
              if (!customTile) return <>{content}</>;
              if (tileData) return customTile(tileData);
              return customTile();
            }}
            backContent={() => {
              const content = tileConfig.backContent?.toString();
              if (!content) return <></>;
              const customTile = CustomTiles[content];
              if (!customTile) return <>{content}</>;
              if (tileData) return customTile(tileData);
              return customTile();
            }}
          />
        );

        setPreviewTile(previewTile);
        setPreviewDrawerOpen(true);
      }
    },
    [previewConfig, previewData]
  );

  const onGbuAddTilesViewSwitcherAction = useCallback((event) => {
    setSelectedLayout(event.selectedLayout);
  }, []);

  const onGbuAddTilesViewPreviewDrawerClose = useCallback(() => {
    setPreviewDrawerOpen(false);
  }, []);

  return !loading ? (
    <div>
      <GbuCMessageBanner
        type={'section'}
        data={
          new ArrayListDataProvider(
            [
              {
                id: 'warning1',
                severity: 'warning',
                summary: 'GbuDynamicDashboardContainer has been deprecated. Use GbuDashboardLandingPage instead.',
                closeAffordance: 'off',
              },
            ],
            { keyAttributes: 'id' }
          )
        }
      />
      <GbuAddTilesView
        gbuAddTilesViewSwitcherVisible={true}
        gbuAddTilesViewResultCountVisible={true}
        gbuAddTilesViewSelectedCountVisible={true}
        gbuAddTilesViewId={'add-tiles-view-01'}
        translations={{
          tilesListViewLabel: translations.tilesListViewLabel,
          noTiles: translations.noTiles,
          countTranslations: getPartialV2Bundle(translations, 'countTranslations'),
          tileTranslations: getPartialV2Bundle(translations, 'tileTranslations'),
          previewDrawerTranslations: getPartialV2Bundle(translations, 'previewDrawerTranslations'),
        }}
        gbuAddTilesViewLayout={selectedLayout}
        gbuAddTilesViewData={provider}
        gbuAddTilesViewPreviewTileConfig={previewTileConfig}
        gbuAddTilesViewPreviewDrawerOpen={previewDrawerOpen}
        gbuAddTilesViewPreviewTile={previewTile}
        onGbuAddTilesViewPreview={onGbuAddTilesViewPreview}
        onGbuAddTilesViewSwitcherAction={onGbuAddTilesViewSwitcherAction}
        onGbuAddTilesViewFavorite={onGbuAddTilesViewFavorite}
        onGbuAddTilesViewSelect={onGbuAddTilesViewSelect}
        onGbuAddTilesViewPreviewDrawerClose={onGbuAddTilesViewPreviewDrawerClose}
        gbuAddTilesViewSelectedCount={selectedCount}
        gbuAddTilesViewResultCount={provider.data.length}
      />
    </div>
  ) : (
    <span />
  );
};

export default AddTilesView;
