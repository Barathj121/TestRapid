import type { FunctionalComponent } from 'preact';
import { useState, useRef, useId, useEffect, useCallback } from 'preact/hooks';
import { useSearchParams } from 'react-router-dom';
import {
  usePage,
  usePageHeader,
  useGbuMetadataService,
  useConfiguration,
  useEmptyState,
  useMutableArrayDataProvider,
  useDirtyData,
  DirtyDataDialogResponse,
} from '@gbu/rapid-providers';
import { GbuCollectionDetailPage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuListView, GbuCollectionContainer, GbuListItemTemplate, GbuSuspenseFallback } from '@gbu/rapid-components';
import { KeySetImpl } from 'ojs/ojkeyset';
import 'ojs/ojlistitemlayout';
import 'ojs/ojselector';
import 'ojs/ojinputsearch';
import 'oj-sp/list-item-template/loader';
import 'oj-sp/detail-panel/loader';
import 'css!./CollectionDetail.css';
import { configurationDefaults } from '../../../constants/configuration';
import { MenuItemDetailPanel } from './MenuItemDetailPanel';
import { CD_PRIMARY_ACTION, CD_SECONDARY_ACTION } from './CollectionDetail.const';

/**
 *  Data type from MetaDataService
 */
export type MenuItemResponseData = {
  data: [{ id: number }];
};

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const CollectionDetail: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [loading, setLoading] = useState(true);

  usePageHeader({
    pageTitle: 'Welcome to GBU JET Foundation',
    showHeader: false,
  });

  usePage({
    id: 'collection-detail',
    layout: 'fullWidth',
  });

  const { showEmptyState } = useEmptyState();

  const [selectionSet, setSelectionSet] = useState<{ id: number }[]>([]);
  const [selectionKey, setSelectionKey] = useState<KeySetImpl<number>>(new KeySetImpl());
  const totalCount = useRef<number>(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const [selector, setSelector] = useState('none');
  const [selectedItemsCount, setSelectedItemsCount] = useState(0);

  const newSelectionKey = useRef<KeySetImpl<number> | null>(null);
  const newSelectionSet = useRef<{ id: number }[]>([]);

  const provider = useMutableArrayDataProvider<{ id: number }>([], {
    keyAttributes: 'id',
  });

  const { isDataDirty, setIsDataDirty, setIsDirtyDataDialogOpen, response, setResponse } = useDirtyData();

  /**
   * update selection states to trigger re-rendering
   */
  const updateSelection = useCallback((): void => {
    if (newSelectionKey.current?.values().size == 1) {
      requestAnimationFrame(() => {
        setSelectionKey(newSelectionKey.current ?? new KeySetImpl());
        setSelectionSet(newSelectionSet.current);
      });
    } else {
      setSelectionKey(newSelectionKey.current ?? new KeySetImpl());
      setSelectionSet(newSelectionSet.current);
    }
    setSelector(newSelectionSet.current.length === 0 ? 'none' : 'indeterminate');
    setSearchParams({ selection: JSON.stringify(newSelectionSet.current.map((selectedItem) => selectedItem.id)) }, { replace: true });
  }, [setSearchParams]);

  /**
   * Event handler for onSelectedChanged and onSelectedKeysChanged events
   *
   * @param event The click event from list view
   * @param data The data to get the details for
   * @param data.id The id of the data
   */
  const handleSingleSelectedChanged = async (event: Event, data: { id: number }): Promise<void> => {
    // process selection change when user click the row.
    // if user click checkbox in a row, event target tage name will be 'INPUT', that event will be handled by handleSelectedKeysChanged
    if ((event.target as HTMLElement).tagName !== 'INPUT') {
      if (selectionKey.has(data.id)) {
        newSelectionSet.current = selectionSet.filter((selectedItem) => selectedItem.id === data.id);
      } else {
        const details = provider.data.find((item) => item.id === data.id);
        if (details) {
          newSelectionSet.current = [details];
        }
      }
      newSelectionKey.current = new KeySetImpl([data.id]);

      if (isDataDirty) {
        setIsDirtyDataDialogOpen(true);
        return;
      }
      updateSelection();
    }
  };
  /**
   * handle the selected key change event when user click the checkbox (selector) on each row
   *
   * @param event The click event from list view
   * @param data The data to get the details for
   * @param data.id The id of the data
   */
  const handleSelectedKeysChanged = async (event: CustomEvent, data: { id: number }): Promise<void> => {
    // selected key can also be changed externally, i.e. by setting selectedKeys for list item template
    // should only process the event when user click checkbox i.e. updated internally
    if (event.detail.updatedFrom === 'internal') {
      if (selectionKey.has(data.id)) {
        newSelectionKey.current = selectionKey.delete([data.id]);
        newSelectionSet.current = selectionSet.filter((selectedItem) => selectedItem.id !== data.id);
      } else {
        const details = provider.data.find((item) => item.id === data.id);
        if (details) {
          newSelectionKey.current = selectionKey.add([details.id]);
          newSelectionSet.current = [details, ...selectionSet];
        }
      }

      if (isDataDirty) {
        setIsDirtyDataDialogOpen(true);
        return;
      }
      updateSelection();
    }
  };

  /**
   * Event handler for selector change
   *
   * @param event change event from select all checkbox
   */
  const handleSelectorChanged = async (event: CustomEvent): Promise<void> => {
    const value = event.detail.value;

    if (value === 'none') {
      setSelectionKey(new KeySetImpl());
      setSelectionSet([]);
      setSearchParams({}, { replace: true });
    } else if (value === 'all') {
      setSelectionKey(new KeySetImpl(provider.data.map((i) => i['id'])));
      setSelectionSet(provider.data as []);
      setSearchParams({ selection: JSON.stringify(provider.data.map((selectedItem) => selectedItem.id)) }, { replace: true });
    }
    setSelector(value);
  };

  const id = useId();
  /**
   * set value using signals to update selectedItemsCount
   * in children components
   */
  setSelectedItemsCount(selectionSet.length);

  useEffect(() => {
    if (!loading) {
      return;
    }
    let selectionParamFromURL: Array<number> = [];
    if (searchParams.get('selection')) {
      selectionParamFromURL = JSON.parse(searchParams.get('selection') as string);
    }
    const keySet = new KeySetImpl<number>(selectionParamFromURL);
    (async () => {
      try {
        const response = await getMetadata<MenuItemResponseData>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: `${configuration.MENU_ITEMS_DOCUMENT_ID}`,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });

        const itemList = response.data;
        provider.data = itemList;
        setLoading(false);
        totalCount.current = itemList.length;
        setSelector(selectionParamFromURL.length === 0 ? 'none' : selectionParamFromURL.length === totalCount.current ? 'all' : 'indeterminate');
        setSelectionKey(keySet);

        const values = Array.from(keySet.values());
        const data = values.map((i) => itemList.find((item) => item.id === i));

        setSelectionSet(data as []);
      } catch (error) {
        showEmptyState();
        console.warn(error);
      }
    })();
  }, [configuration, getMetadata, loading, provider, searchParams, showEmptyState]);

  const detailPanelActionListener = useCallback(
    (event: CustomEvent): void => {
      switch (event.detail.type) {
        case 'dataChange':
          setIsDataDirty(true);
          setResponse(DirtyDataDialogResponse.None);
          break;
        case 'update':
          setIsDataDirty(false);
          setResponse(DirtyDataDialogResponse.None);
          break;
        case 'cancel':
          setIsDirtyDataDialogOpen(true);
          break;
        case '':
          break;
      }
    },
    [setIsDataDirty, setIsDirtyDataDialogOpen, setResponse]
  );

  useEffect(() => {
    window.addEventListener('detailPanelAction', detailPanelActionListener);
    return () => {
      window.removeEventListener('detailPanelAction', detailPanelActionListener);
    };
  }, [detailPanelActionListener]);

  selectionSet.forEach((item) => {
    item['dirtyDataFlag'] = isDataDirty;
  });

  useEffect(() => {
    switch (response) {
      case DirtyDataDialogResponse.Discard:
        if (newSelectionKey.current) {
          updateSelection();
        }
        window.dispatchEvent(
          new CustomEvent('userResponse', {
            detail: {
              response,
            },
          })
        );
        break;
      case DirtyDataDialogResponse.Cancel:
        setResponse(DirtyDataDialogResponse.None);
        setSelectionKey(new KeySetImpl<number>(selectionKey.values()));
        break;
    }
  }, [response, setResponse, updateSelection, selectionKey]);

  return !loading ? (
    <GbuCollectionDetailPage
      pageTitle="Menu Items"
      displayMode="light"
      selectedItems={selectionSet}
      secondaryActions={CD_SECONDARY_ACTION}
      noSelection={<GbuEmptyState displayOptions={{ layout: 'other' }} primaryText="After you select items, you can view the details here." />}
      detailTemplate={(item) => <MenuItemDetailPanel item={item} selectedItemsCount={selectedItemsCount} />}
    >
      <GbuCollectionContainer
        smartFilters={{ askHint: 'Search by Name' }}
        displayOptions={{ selector: 'on', add: 'off', columns: 'off', delete: 'off', export: 'off' }}
        selector={selector}
        onselectorChanged={handleSelectorChanged}
        functionalPrimaryActions={CD_PRIMARY_ACTION}
        selectedItemsCount={selectedItemsCount}
        totalItemsCount={totalCount.current}
      >
        <GbuListView aria-label="list of items" data={provider} selected={selectionKey} selectionMode="multiple" selectionRequired={false} id={id}>
          <template
            slot="itemTemplate"
            render={({ data }) => {
              return (
                <GbuListItemTemplate
                  selector={{ rowKey: data.id, selectionMode: 'multiple', ariaLabel: data.name }}
                  selectedKeys={selectionKey}
                  onClick={(event) => handleSingleSelectedChanged(event, data)}
                  onselectedKeysChanged={(event) => handleSelectedKeysChanged(event, data)}
                  columns={[{ primaryText: data.name, tertiaryText: data.price }]}
                />
              );
            }}
          />
        </GbuListView>
      </GbuCollectionContainer>
    </GbuCollectionDetailPage>
  ) : (
    <GbuSuspenseFallback />
  );
};

export default CollectionDetail;
