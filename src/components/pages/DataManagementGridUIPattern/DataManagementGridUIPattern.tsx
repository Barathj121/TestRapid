import type { FunctionalComponent, VNode } from 'preact';
import type { DataGridCellContext, DataGridHeaderContext, DataGridLabelContext } from '@gbu/rapid-pages';
import { DRAWER_OPTION, GbuGridUIPatternPage, type GbuGridUIPatternPageProps } from '@gbu/rapid-pages';
import {
  DataGridDataProvider,
  defaultOptions,
  useArrayDataProvider,
  useConfiguration,
  useEmptyState,
  useGbuMetadataService,
  usePage,
  usePageHeader,
  useRouting,
} from '@gbu/rapid-providers';
import { CellRenderer } from './renderers/CellRenderer/CellRenderer';
import { GbuContextMenu, GbuInAppNavigationEnhanced, GbuSortableRowHeaderLabel } from '@gbu/rapid-components';
import { useMemo, useState } from 'preact/hooks';

import { gridColumns, type ValidWidthFormats } from './assets/gridColumns';
import { SAMPLE_CHILDREN_FUNCTION } from './assets/sampleChildrenFunction';
import type { DataManagementPageIntrinsicProps } from 'oj-sp/data-management-page/data-management-page';

import './dataManagementGridUIPattern.css';
import { BottomDrawerDataGrid } from './drawerContent/BottomDrawerDataGrid';
import { RowSelectionProvider, type SelectedRows } from './providers/RowSelectionProvider';
import type { DrawerState } from 'oj-sp/bottom-drawer-template/bottom-drawer-template-types';
import { SAMPLE_FETCH_DELEGATE } from './assets/sampleFetchDelegate';
import type { DataGridData } from './dataGridDataModel';
import { configurationDefaults } from '../../../constants/configuration';
import type { GbuInAppNavigationItems, GbuInAppNavigationItemsResponseData } from '@gbu/rapid-models';

/**
 * Gets the column width style for the specified
 * column context.
 *
 * @param context any object containing an index property.
 * @param context.index The column index to size.
 * @returns `width:${number}px;`
 */
function getColumnWidth(context: { index: number }): ValidWidthFormats {
  const col = gridColumns[context.index];
  if (typeof col.width === 'function') {
    return col.width(col);
  }
  return col.width;
}

/**
 * Row header template renderer function. Row headers are
 * fixed or "sticky" columns at the leftmost viewport
 * extent for LTR languages and at the rightmost viewport
 * extent for RTL languages. This renderer is called when
 * options.fixedColumnCount or options.fixedColumnEndCount
 * is set in the DataProvider.
 *
 * @param context The context provided by the data grid.
 * @returns VNode
 */
function rowHeaderTemplateFunction(context: DataGridHeaderContext<DataGridData>): VNode {
  const {
    data,
    metadata: { column, effectiveIndex },
  } = context.item;

  return (
    <CellRenderer
      dataProvider={context.datasource as DataGridDataProvider<DataGridData>}
      data={data}
      column={column}
      columnIndex={effectiveIndex}
      sortDirection={column.sortDirection}
    />
  );
}

/**
 * Template function used to render the row header
 *
 * @param context The context provided by the data grid
 * @returns VNode
 */
function rowHeaderLabelTemplateFunction(context: DataGridLabelContext<string>): VNode {
  const {
    data,
    metadata: { column },
  } = context.item;
  const sortIconAriaLabel = column.sortDirection === 'descending' ? 'Sort Ascending' : 'Sort Descending';
  return (
    <GbuSortableRowHeaderLabel
      sortIconAriaLabel={sortIconAriaLabel}
      label={data}
      sortDirection={column.sortable ? column.sortDirection : undefined}
      column={column}
    />
  );
}

/**
 * Example page for the Data Management Grid UI pattern.
 *
 * @returns VNode
 */
export const DataManagementGridUIPattern: FunctionalComponent = (): VNode => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const { onRouteChange } = useRouting();
  const [inAppNavItems, setInAppNavItems] = useState<GbuInAppNavigationItems[]>([]);
  const inAppNavItemsDataProvider = useArrayDataProvider<GbuInAppNavigationItems>(inAppNavItems, { keyAttributes: 'id' });

  usePageHeader({
    pageTitle: 'Data Management Grid UI Pattern',
    showHeader: false,
  });

  usePage({
    id: 'data-management-grid-pattern',
    layout: 'fixedWidth',
  });

  const { showEmptyState } = useEmptyState();

  const [bottomDrawerState, setBottomDrawerState] = useState<DataManagementPageIntrinsicProps['bottomDrawerState']>('minimized');
  const [selectedRows, setSelectedRows] = useState<SelectedRows | null>();
  const dataManagementDataProvider = useMemo(() => {
    const dataMap = JSON.parse(configuration.DATA_MGMT_NODE_DOCUMENT_ID);
    const dp = new DataGridDataProvider<DataGridData>({
      ...defaultOptions,
      keyAttributes: 'id',
      columns: gridColumns,
      fixedColumnCount: 2,
      fixedColumnEndCount: 0,
      watchDataProperties: true,
    });
    /**
     * sample fetch delegate
     *
     * @param offset The offset to begin the fetching from.
     * @returns function to fetch delegate
     */
    dp.fetchDelegate = async (offset: number) => {
      try {
        return await SAMPLE_FETCH_DELEGATE(offset, getMetadata, configuration);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
      return null;
    };
    /**
     * sample children function
     *
     * @param parent The parent item to get the children of.
     * @param parent.id The id of the parent.
     * @returns function to fetch children
     */
    dp.childrenFunction = (parent: { id: string }) => {
      return SAMPLE_CHILDREN_FUNCTION(parent, getMetadata, configuration, dataMap);
    };
    dp.childrenField = 'children';
    /**
     * Placeholder function to determine ahead of time whether
     * the data will have children. This can be used to
     * determine if a disclosure icon should be displayed.
     *
     * @param data The parent item to inspect
     * @param data.children The property to inspect
     * @returns boolean
     */
    dp.willHaveChildrenFunction = (data: { children?: unknown } | undefined) => !data?.children;
    return dp;
  }, [configuration, getMetadata, showEmptyState]);

  const gbuGridProps = useMemo<GbuGridUIPatternPageProps['gbuDataGridProps']>(() => {
    let isRightClick = false;
    return {
      /**
       * Updates the selected rows and makes it
       * available via the RowSelectionContext.
       *
       * @param event The event dispatched by the grid.
       */
      onselectionChanged: (event) => {
        if (isRightClick) {
          isRightClick = false;
          return;
        }
        if (!event.detail.value.length) {
          setSelectedRows(null);
          return;
        }
        const [selectedRow] = event.detail.value;
        const dataAtIndex = dataManagementDataProvider[selectedRow.startIndex?.row ?? -1];
        if (dataAtIndex && !dataManagementDataProvider.willHaveChildrenFunction?.(dataAtIndex)) {
          setSelectedRows(event.detail.value);
          setBottomDrawerState('auto');
        }
      },
      /**
       * Determines if this is a right-click
       * which will display a context menu and
       * prevents the drawer from opening.
       *
       * @param event The CustomEvent
       */
      onojBeforeCurrentCell: (event: CustomEvent) => {
        const { originalEvent } = event.detail;
        if (originalEvent?.button === 2) {
          isRightClick = true;
        }
      },
      editMode: 'cellNavigation',
      selectionMode: { row: 'multiple' },
      header: { column: { style: getColumnWidth, freezable: 'disable', hidable: 'disable' } },
      class: 'data-management-grid-ui-pattern',
      data: dataManagementDataProvider,
      cell: { alignment: { horizontal: 'start', vertical: 'center' } },

      /**
       * Sort request handler responsible for
       * updating the columns with the correct
       * sort direction and passing the specified
       * sort comparator to the data provider.
       *
       * @param event The CustomEvent dispatched by the data grid
       */
      onojSortRequest(event: CustomEvent) {
        const { direction, item } = event.detail;
        gridColumns.forEach((col) => col.sortable && (col.sortDirection = 'unsorted'));
        const column = item.metadata.column;
        column.sortDirection = direction;
        if (column.sortComparator) {
          dataManagementDataProvider.sort(column.sortComparator);
        }
      },

      /**
       * Cell template renderer.
       *
       * @param context The context provided by the data grid
       * @returns VNode
       */
      cellTemplate: (context: DataGridCellContext<DataGridData>): VNode => (
        <CellRenderer
          dataProvider={context.datasource as DataGridDataProvider<DataGridData>}
          data={context.item.data}
          column={context.item.metadata.gridHeaderItem.metadata.column}
          columnIndex={context.item.metadata.gridHeaderItem.metadata.effectiveIndex}
        />
      ),
      rowHeaderLabelTemplate: rowHeaderLabelTemplateFunction,
      rowHeaderTemplate: rowHeaderTemplateFunction,
      rowEndHeaderTemplate: rowHeaderTemplateFunction,

      /**
       * Renders the context menu.
       *
       * @returns VNode
       */
      contextMenu: (
        <GbuContextMenu
          menuProps={{ slot: 'contextMenu' }}
          menuItemsDelegate={() => {
            return [
              { label: 'Cut', value: this },
              { label: 'Copy' },
              { label: 'Delete' },
              { label: '----' },
              { label: 'Add Control Account Above' },
              { label: 'Add Control Account Below' },
              { label: 'Add Work Package' },
            ];
          }}
        />
      ),
    };
  }, [dataManagementDataProvider]);

  useMemo(() => {
    (async function callFetch() {
      try {
        const response = await getMetadata<GbuInAppNavigationItemsResponseData<GbuInAppNavigationItems>>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.IN_APP_NAVIGATION_ITEMS_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        const items = response.data;
        setInAppNavItems(items);
      } catch (error) {
        console.warn(error instanceof Error ? error.message : error);
        return;
      }
    })();
  }, [configuration, getMetadata]);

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
      <RowSelectionProvider value={[selectedRows, setSelectedRows]}>
        <GbuGridUIPatternPage
          gbuDataManagementPageProps={{
            bottomOpened: 'inner' as DataManagementPageIntrinsicProps['bottomOpened'],
            bottomDisplay: DRAWER_OPTION.REFLOW_MODELESS,
          }}
          gbuDataGridProps={gbuGridProps}
          gbuCollectionContainerAdvancedProps={{ displayOptions: { export: 'on' } }}
          userDefinedBottomDrawerTemplateContent={<BottomDrawerDataGrid />}
          gbuBottomDrawerTemplateProps={{
            drawerTitle: 'Testing',
            drawerState: bottomDrawerState,
            discoverability: 'on',
            displayOptions: { drawerMode: 'fixed', maximize: 'on' },
            /**
             * Bottom drawer state updater
             *
             * @param newBottomDrawerState The new bottom drawer state.
             */
            onDrawerStateChanged: (newBottomDrawerState: DrawerState) => {
              setBottomDrawerState(newBottomDrawerState);
            },
          }}
          gbuGeneralDrawerProps={{ drawerTitle: 'My Drawer', drawerSize: 'md' }}
          gbuMessageUnsavedChangesProps={{ display: 'save', openDialog: false }}
        />
      </RowSelectionProvider>
      <GbuInAppNavigationEnhanced
        visible={true}
        navigationData={inAppNavItemsDataProvider}
        selection={'data-management-grid-pattern'}
        onspSelectionChanged={handleInAppNavItemsClicked}
      />
    </>
  );
};

export default DataManagementGridUIPattern;
