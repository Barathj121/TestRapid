import type { FunctionalComponent } from 'preact';
import { usePageHeader, usePage, useGbuMetadataService, useConfiguration, useEmptyState } from '@gbu/rapid-providers';
import { GbuDynamicDashboardContainer, GbuDynamicDashboardTile, GbuCMessageBanner } from '@gbu/rapid-components';
import type { GbuDynamicDashboardContainerProps, GbuDynamicDashboardTileAction, GbuDynamicDashboardTileProps } from '@gbu/rapid-models';
import { useCallback, useEffect, useState } from 'preact/hooks';
import * as CustomTiles from './tiles';
import { configurationDefaults } from '../../../constants/configuration';
import { HEADER_CONTEXTUAL_INFO } from './DynamicDashboard.const';
import ArrayListDataProvider from 'ojs/ojarraydataprovider';
/**
 *  Data type from MetaDataService
 */
export type DynamicDashboardResponseData = {
  data: GbuDynamicDashboardTileProps[] | Record<string, string>[];
};

/**
 *  Example slide drawer page for RAPID applications.
 *
 *  @returns JSX for the slide drawer page.
 */
export const DynamicDashboardPage: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [getTiles, setTiles] = useState<GbuDynamicDashboardTileProps[]>([]);
  const [getData, setData] = useState<Record<string, string>[]>([]);

  usePageHeader({
    pageTitle: 'Dynamic Dashboard Page',
    pageSubtitle: 'An example of how to use the Dynamic Dashboard',
    showHeader: true,
    contextualInfo: HEADER_CONTEXTUAL_INFO,
    displayOptions: {
      goToParent: false,
      contextualInfoLabel: true,
    },
    avatar: {
      initials: 'TE',
    },
  });

  usePage({
    id: 'dynamic-dashboard',
    layout: 'fixedWidth',
  });

  const { showEmptyState } = useEmptyState();

  const properties = {
    hideTileOnResize: false,
    centered: true,
    /**
     * JETs instruction for masonry layout center
     * see: https://www.oracle.com/webfolder/technetwork/jet/jetCookbook.html?component=masonryLayout&demo=centeredMasonryLayout
     *
     * Restrict the max width of the MasonryLayout to be a multiple of the column width / overall max width of the items
     */
    centeredWidth: 1300,
    /**
     * The masonry layout only performs the reordering animation, but it's not actually reordering the tiles data array,
     * we have to take care of that using this handler.
     *
     * @param event contains the positions from and where the tile in going to be moved within the layout
     */
    onTileReorder: (event) => {
      const { detail } = event;
      const reOrderedTiles = [...getTiles];
      reOrderedTiles.splice(detail.toIndex, 0, reOrderedTiles.splice(detail.fromIndex, 1)[0]);
      setTiles(reOrderedTiles);
    },
  } as GbuDynamicDashboardContainerProps;

  useEffect(() => {
    // Initialize the test data
    (async () => {
      try {
        const documentIds = [`${configuration.DYNAMIC_DASHBOARD_TILES_DOCUMENT_ID}`, `${configuration.DYNAMIC_DASHBOARD_DATA_DOCUMENT_ID}`];
        const responses = await Promise.all(
          documentIds.map(
            async (documentId) =>
              await getMetadata<DynamicDashboardResponseData>({
                endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
                documentId,
                partnerId: configuration.USER_PARTNER_ID,
                userId: configuration.USER_ID,
                tenantId: configuration.USER_TENANT_ID,
                userRoles: configuration.USER_ROLES,
              })
          )
        );
        const [tiles, data] = responses.map((responses) => responses.data) as [GbuDynamicDashboardTileProps[], Record<string, string>[]];
        setTiles(tiles);
        setData(data);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
    })();
  }, [configuration, getMetadata, showEmptyState]);

  /**
   * Flip Action Handler
   *
   * @param act Tile Action
   */
  const onFlip = useCallback((act: GbuDynamicDashboardTileAction): void => {
    console.log('Flip Action', act);
  }, []);
  /**
   * Remove Action Handler
   *
   * @param act Tile Action
   */
  const onRemove = useCallback((act: GbuDynamicDashboardTileAction): void => {
    console.log('Remove Action', act);
  }, []);
  /**
   * Resize Action Handler
   *
   * @param act Tile Action
   */
  const onResize = useCallback((act: GbuDynamicDashboardTileAction): void => {
    console.log('Resize Action', act);
  }, []);
  /**
   * Reload Action Handler
   *
   * @param act Tile Action
   */
  const onReload = useCallback((act: GbuDynamicDashboardTileAction): void => {
    console.log('Reload Action', act);
  }, []);
  /**
   * Other Action Handler
   *
   * @param act Tile Action
   */
  const onOther = useCallback((act: GbuDynamicDashboardTileAction): void => {
    console.log('Other Action', act);
  }, []);

  const tiles = getTiles.map((tile) => {
    return (
      <GbuDynamicDashboardTile
        key={tile.id}
        {...tile}
        frontContent={() => {
          const str = tile.frontContent.toString();
          const t = CustomTiles[str];
          if (!t) return <>{str}</>;
          const data = getData[tile.id];
          if (data) return t(data);
          return t();
        }}
        backContent={() => {
          const str = tile.backContent?.toString();
          if (!str) return <></>;
          const t = CustomTiles[str];
          if (!t) return <>{str}</>;
          const data = getData[tile.id];
          if (data) return t(data);
          return t();
        }}
        onTileReload={onReload}
        onTileOther={onOther}
        onTileFlip={onFlip}
        onTileResize={onResize}
        onTileRemove={onRemove}
      />
    );
  });

  if (!tiles.length) return <></>;
  return (
    <>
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
      <GbuDynamicDashboardContainer {...properties}>{tiles}</GbuDynamicDashboardContainer>
    </>
  );
};

export default DynamicDashboardPage;
