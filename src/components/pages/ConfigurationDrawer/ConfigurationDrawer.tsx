import type { FunctionalComponent } from 'preact';
import { useConfiguration, useGbuMetadataService, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuDataManagementPage, OPEN_STATUS } from '@gbu/rapid-pages';
import {
  GbuCollectionContainer,
  GbuConfigurationDrawerTemplate,
  GbuDataGrid,
  GbuFormLayout,
  GbuInputDate,
  GbuInputNumber,
  GbuInputText,
} from '@gbu/rapid-components';
import {
  dateConverter,
  formatColumnHeader,
  getColumnHeaderStyle,
  type DataDetails,
  type GridDataMockService,
  type gridDataType,
} from './assets/ConfigurationDrawer.const';
import { useState, useEffect, useMemo } from 'preact/hooks';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import ListDataProviderView from 'ojs/ojlistdataproviderview';
import { RowDataGridProvider } from 'ojs/ojrowdatagridprovider';
import type { Item } from 'ojs/ojdataprovider';
import { configurationDefaults } from '../../../constants/configuration';
import './ConfigurationDrawer.css';

/**
 *  Example Configuration Drawer Template page for RAPID applications.
 *
 *  @returns JSX for the Configuration Drawer Template page.
 */
export const ConfigurationDrawer: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [gridDataItems, setGridDataItems] = useState<gridDataType[]>([]);
  const [endOpened, setEndOpened] = useState<OPEN_STATUS>(OPEN_STATUS.NONE);
  const [rowIndex, setRowIndex] = useState<number>(-1);
  const [drawerFormData, setDrawerFormData] = useState<gridDataType>({});

  usePageHeader({
    showHeader: false,
  });

  usePage({
    id: 'configuration-drawer',
    layout: 'edgeToEdge',
    pillar: 'default',
  });

  useEffect(() => {
    (async () => {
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
    })();
  }, [configuration, getMetadata]);

  const dataGridProvider = useMemo(() => {
    const arrayDataProvider = new ArrayDataProvider<string, DataDetails>(gridDataItems as gridDataType[]);
    const listDataProviderView = new ListDataProviderView<string, DataDetails, string, DataDetails>(arrayDataProvider);
    let columns: RowDataGridProvider.NestedHeader[];
    const dataGridProvider = new RowDataGridProvider<string | number, string, DataDetails>(listDataProviderView, {
      columns: {
        rowHeader: ['index'],
        /**
         * Item
         *
         * @param item DataGrid Item
         * @returns keys
         */
        databody: (item: Item<string, DataDetails>) => {
          const keys = Object.keys(item.data);
          keys.splice(keys.indexOf('index'), 1);
          columns = keys as RowDataGridProvider.NestedHeader[];
          return keys;
        },
      },
      columnHeaders: {
        /**
         * Adding column headers
         *
         * @returns column headers
         */
        column: () => columns.slice(),
      },
    });
    return dataGridProvider;
  }, [gridDataItems]);

  const dataGrid = useMemo(
    () => (
      <GbuDataGrid
        class="data-grid-container"
        data={dataGridProvider}
        scrollPolicy={'loadMoreOnScroll'}
        editMode={'none'}
        selectionMode={{ row: 'single' }}
        onselectionChanged={(event) => {
          if (event.detail.value.length) {
            const currentRowIndex = event.detail.value[0].endIndex?.row as number;
            setRowIndex(currentRowIndex);
            setDrawerFormData(gridDataItems[currentRowIndex]);
          }
        }}
        header={{
          column: {
            hidable: 'disable',
            alignment: {
              horizontal: 'start',
              vertical: 'center',
            },
            style: getColumnHeaderStyle,
          },
        }}
        cell={{
          alignment: {
            horizontal: 'left',
          },
        }}
      >
        <template slot="columnHeaderContentTemplate" render={(header) => formatColumnHeader(header)} />
        <template
          slot="cellTemplate"
          render={(cell) => {
            if (cell.item.columnIndex === 3 || cell.item.columnIndex === 5 || cell.item.columnIndex === 16) {
              return dateConverter.format(cell.item.data.data);
            } else if (cell.item.columnIndex === 17) {
              return cell.item.data.data.toString();
            }
            return cell.item.data.data;
          }}
        />
      </GbuDataGrid>
    ),
    [dataGridProvider, gridDataItems]
  );

  return (
    <>
      <GbuDataManagementPage
        pageTitle="Configuration Drawer Page"
        primaryAction={{
          label: 'Submit',
          disabled: true,
        }}
        displayMode={'mixed'}
        innerEnd={
          <GbuConfigurationDrawerTemplate
            drawerTitle={'Drawer Title'}
            primaryAction={{
              label: 'Restore Defaults',
              display: 'disabled',
            }}
            onspClose={() => {
              setEndOpened(OPEN_STATUS.NONE);
            }}
          >
            {rowIndex === -1 ? (
              <div>Select a value from the grid to view.</div>
            ) : (
              <GbuFormLayout>
                <GbuInputText labelHint="First Name" value={drawerFormData.firstName} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Last Name" value={drawerFormData.lastName} class="oj-sm-margin-4x-bottom" />
                <GbuInputNumber label-hint="Balance" value={drawerFormData.balance} class="oj-sm-margin-4x-bottom" />
                <GbuInputNumber label-hint="Total Amount Order" value={drawerFormData.totalAmountOrdered} class="oj-sm-margin-4x-bottom" />
                <GbuInputDate label-hint="Last Order" value={drawerFormData.lastOrder?.toString()} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Company" value={drawerFormData.company} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Short Name" value={drawerFormData.shortName} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Phone" value={drawerFormData.phone} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="City" value={drawerFormData.city} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="State" value={drawerFormData.state} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Zip" value={drawerFormData.zip} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Gender" value={drawerFormData.gender} class="oj-sm-margin-4x-bottom" />
                <GbuInputText label-hint="Age" value={drawerFormData.age} class="oj-sm-margin-4x-bottom" />
                <GbuInputNumber label-hint="Height" value={drawerFormData.height} class="oj-sm-margin-4x-bottom" />
                <GbuInputNumber label-hint="Weight" value={drawerFormData.weight} class="oj-sm-margin-4x-bottom" />
              </GbuFormLayout>
            )}
          </GbuConfigurationDrawerTemplate>
        }
        endOpened={endOpened as OPEN_STATUS}
      >
        <GbuCollectionContainer
          displayOptions={{
            add: 'off',
            delete: 'off',
            export: 'off',
            columns: 'off',
            selector: 'off',
          }}
          functionalPrimaryActions={[
            {
              id: 'openConfigurationDrawer',
              label: 'Open Configuration Drawer',
              display: 'on',
            },
          ]}
          onspPrimaryAction={() => {
            setEndOpened(OPEN_STATUS.INNER);
          }}
        >
          {dataGrid}
        </GbuCollectionContainer>
      </GbuDataManagementPage>
    </>
  );
};

export default ConfigurationDrawer;
