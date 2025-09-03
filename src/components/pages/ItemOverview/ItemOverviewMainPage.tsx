import type { FunctionalComponent } from 'preact';
import { useConfiguration, useGbuMetadataService, useMutableArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuGeneralOverviewPage } from '@gbu/rapid-pages';
import { GbuListView } from '@gbu/rapid-components';
import { useEffect, useState, useCallback } from 'preact/hooks';
import { configurationDefaults } from '../../../constants/configuration';
import profileImage1 from '../../../images/item-overview/50sAsianMan.png';
import profileImage2 from '../../../images/hcm/placeholder-male-01.png';
import profileImage3 from '../../../images/hcm/placeholder-male-03.png';
import profileImage4 from '../../../images/hcm/placeholder-female-01.png';
import profileImage5 from '../../../images/hcm/placeholder-female-02.png';
import profileImage6 from '../../../images/hcm/placeholder-female-03.png';
import './ItemOverviewMainPage.css';
import type { ItemDataType, ItemOverviewMockServiceResponseType } from './assets/ItemOverview.const';
import { useNavigate } from 'react-router-dom';

/**
 *  Example ItemOverview Main page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const ItemOverviewMainPage: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const listItemsDP = useMutableArrayDataProvider<{ Index: number }>([], { keyAttributes: 'Index' });
  const [itemOverviewItems, setItemOverviewItems] = useState<ItemDataType[]>([]);
  const [, setEmployeeIndex] = useState(0);
  const [, setEmployeeData] = useState<ItemDataType>();
  const navigate = useNavigate();

  usePageHeader({
    pageTitle: 'ItemOverview Main Page',
    pageSubtitle: 'GbuItemOverviewPage',
    showHeader: false,
  });

  usePage({
    id: 'item-overview-main-page',
    layout: 'fixedWidth',
  });

  useEffect(() => {
    (async () => {
      const itemOverviewResponse = await getMetadata<ItemOverviewMockServiceResponseType>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.ITEM_OVERVIEW_EMPLOYEE_DATA_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const itemOverviewItems = itemOverviewResponse.items;
      listItemsDP.data = itemOverviewItems;
      setItemOverviewItems(itemOverviewResponse.items);
    })();
  }, [configuration, getMetadata, listItemsDP]);

  const getImage = useCallback((id) => {
    const imageSrc = [
      { id: '0', src: profileImage1 },
      { id: '1', src: profileImage2 },
      { id: '2', src: profileImage3 },
      { id: '3', src: profileImage4 },
      { id: '4', src: profileImage5 },
      { id: '5', src: profileImage6 },
      { id: '6', src: profileImage1 },
      { id: '7', src: profileImage2 },
      { id: '8', src: profileImage3 },
      { id: '9', src: profileImage4 },
    ];
    const srcObj = imageSrc.find((ele) => ele.id == id) || { src: '' };
    return {
      src: srcObj.src,
      initials: '',
    };
  }, []);

  /**
   * Navigating to ItemOverview page
   *
   * @param data Current Employee data
   */
  const navigateToItemOverview = (data: ItemDataType): void => {
    navigate(`/item-overview/?personIndex=${data.Index}`, {
      state: {
        allItems: itemOverviewItems,
        currentItem: data,
        firstItemIndex: itemOverviewItems[0].Index,
        lastItemIndex: itemOverviewItems[itemOverviewItems.length - 1].Index,
      },
    });
  };

  return (
    <>
      <GbuGeneralOverviewPage
        badge={{
          text: 'RAPID UI',
          status: 'success',
        }}
        avatar={{
          initials: 'IO',
        }}
        displayOptions={{
          contextualInfoLabel: true,
          goToParent: false,
        }}
      >
        <GbuListView
          data-testid="employee-list"
          aria-label="list of employees"
          data={listItemsDP}
          selectionMode={'single'}
          selectionRequired={false}
          id="employee-list"
        >
          <template
            slot={'itemTemplate'}
            render={({ data }) => {
              return (
                <oj-sp-list-item-template
                  class="oj-list-item-template-style"
                  columns={[{ primaryText: data.DisplayName, avatar: getImage(data.Index) }]}
                  primaryAction={{
                    label: 'Overview',
                    icon: 'oj-ux-ico-item-overview',
                    display: 'on',
                  }}
                  onspPrimaryAction={() => {
                    setEmployeeIndex(data.Index);
                    setEmployeeData(itemOverviewItems[data.Index]);
                    navigateToItemOverview(data);
                  }}
                />
              );
            }}
          />
        </GbuListView>
      </GbuGeneralOverviewPage>
    </>
  );
};

export default ItemOverviewMainPage;
