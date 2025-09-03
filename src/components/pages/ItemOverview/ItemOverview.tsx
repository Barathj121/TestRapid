import type { FunctionalComponent } from 'preact';
import { usePageHeader, usePage, useConfiguration, useGbuMetadataService, useRouting, useArrayDataProvider } from '@gbu/rapid-providers';
import { GbuItemOverviewPage } from '@gbu/rapid-pages';
import { GbuInputNumber, GbuInputText, GbuLabel, GbuItemOverview, GbuInAppNavigationEnhanced } from '@gbu/rapid-components';
import { ItemOverviewProvider } from '@gbu/rapid-providers';
import type { GbuInAppNavigationItems, GbuInAppNavigationItemsResponseData } from '@gbu/rapid-models';
import { configurationDefaults } from '../../../constants/configuration';
import { useState, useEffect, useCallback } from 'preact/hooks';
import profileImage1 from '../../../images/item-overview/50sAsianMan.png';
import profileImage2 from '../../../images/hcm/placeholder-male-01.png';
import profileImage3 from '../../../images/hcm/placeholder-male-03.png';
import profileImage4 from '../../../images/hcm/placeholder-female-01.png';
import profileImage5 from '../../../images/hcm/placeholder-female-02.png';
import profileImage6 from '../../../images/hcm/placeholder-female-03.png';
import type { ItemDataType, NavigationButton, ItemOverviewMockServiceResponseType } from './assets/ItemOverview.const';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BadgeStatus } from 'oj-sp/common/badge';

/**
 *  Example item overview page for RAPID applications.
 *
 *  @returns JSX for the item overview page.
 */
export const ItemOverviewPage: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const { onRouteChange } = useRouting();
  const [inAppNavItems, setInAppNavItems] = useState<GbuInAppNavigationItems[]>([]);
  const inAppNavItemsDataProvider = useArrayDataProvider<GbuInAppNavigationItems>(inAppNavItems, { keyAttributes: 'id' });
  const [itemOverviewAllItems, setItemOverviewAllItems] = useState<ItemDataType[]>([]);
  const [itemOverviewOneItem, setItemOverviewOneItem] = useState<ItemDataType>();
  const [itemIndex, setItemIndex] = useState<number>(0);
  const [nextButton, setNextButton] = useState<NavigationButton>();
  const [previousButton, setPreviousButton] = useState<NavigationButton>();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();

  const navigateCallback = useCallback(() => {
    navigate('/item-overview-main-page');
  }, [navigate]);

  usePageHeader({
    showHeader: false,
  });

  usePage({
    id: 'item-overview',
    layout: 'fixedWidth',
    pageBackground: false,
  });

  useEffect(() => {
    (async () => {
      const inAppNavigationResponse = await getMetadata<GbuInAppNavigationItemsResponseData<GbuInAppNavigationItems>>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.IN_APP_NAVIGATION_ITEMS_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const items = inAppNavigationResponse.data;
      setInAppNavItems(items);
      if (state === null) {
        (async () => {
          const itemOverviewResponse = await getMetadata<ItemOverviewMockServiceResponseType>({
            endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
            documentId: configuration.ITEM_OVERVIEW_EMPLOYEE_DATA_DOCUMENT_ID,
            partnerId: configuration.USER_PARTNER_ID,
            userId: configuration.USER_ID,
            tenantId: configuration.USER_TENANT_ID,
            userRoles: configuration.USER_ROLES,
          });
          const personIndex = Number(searchParams.get('personIndex'));
          setItemOverviewAllItems(itemOverviewResponse.items);
          setItemOverviewOneItem(itemOverviewResponse.items[personIndex]);
          setNextButton(undefined);
          setPreviousButton(undefined);
        })();
      } else {
        setItemOverviewAllItems(state.allItems);
        setItemOverviewOneItem(state.currentItem);
        // Checking if currentItem is the last item,
        // if yes, then disabling the Next button otherwise
        // updating label to currentItem + 1 item.DisplayName
        state.currentItem.Index === state.lastItemIndex
          ? setNextButton(undefined)
          : setNextButton({
              id: 'next',
              label: state.allItems[state.currentItem.Index + 1].DisplayName,
            });
        // Checking if currentItem is the first item,
        // if yes, then disabling the Previous button otherwise
        // updating label to currentItem - 1 item.DisplayName
        state.currentItem.Index > state.firstItemIndex
          ? setPreviousButton({
              id: 'Previous',
              label: state.allItems[state.currentItem.Index - 1].DisplayName,
            })
          : setPreviousButton(undefined);
        setItemIndex(state.currentItem.Index);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  /**
   * Fetching Next Item
   */
  const fetchNextItem = (): void => {
    // Verifying that while navigating using Next Button,
    // control should not go beyond allItems.length-1.
    if (itemIndex + 1 < itemOverviewAllItems.length) {
      setItemOverviewOneItem(itemOverviewAllItems[itemIndex + 1]);
      // Setting new itemIndex
      setItemIndex(itemIndex + 1);
      // Setting Next Button label.
      setPreviousButton({ id: 'previous', label: itemOverviewAllItems[itemIndex].DisplayName });
      // Checking if the item that is going to be loaded is the last item
      // if yes then disabling the Next button
      // else setting the Next button label to +2 itemIndex.DisplayName
      itemIndex + 2 === itemOverviewAllItems.length
        ? setNextButton(undefined)
        : setNextButton({ id: 'next', label: itemOverviewAllItems[itemIndex + 2].DisplayName });

      // Updating URL query param personId to nextItem.PersonId
      navigate(`/item-overview/?personId=${itemOverviewAllItems[itemIndex + 1].PersonId}`);
    }
  };

  /**
   * Fetching Previous Item
   */
  const fetchPreviousItem = (): void => {
    // Verifying that while navigating using Previous Button,
    // control should not go below 0 (first itemIndex).
    if (itemIndex - 1 >= 0) {
      // Setting ItemOverview Item that is going to be loaded on Previous button click.
      setItemOverviewOneItem(itemOverviewAllItems[itemIndex - 1]);
      // Setting new itemIndex
      setItemIndex(itemIndex - 1);
      // Setting Next Button label.
      setNextButton({ id: 'next', label: itemOverviewAllItems[itemIndex].DisplayName });
      // Checking if the item that is going to be loaded is the last item
      // if yes then disabling the Previous button
      // else setting the Previous button label to -2 itemIndex.DisplayName
      itemIndex - 1 === 0
        ? setPreviousButton(undefined)
        : setPreviousButton({ id: 'previous', label: itemOverviewAllItems[itemIndex - 2].DisplayName });

      // Updating URL query param personId to previousItem.PersonId
      navigate(`/item-overview/?personId=${itemOverviewAllItems[itemIndex - 1].PersonId}`);
    }
  };

  const getImage = useCallback((id): string => {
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
    const srcObj = imageSrc.find((ele) => ele.id == id);
    if (srcObj !== undefined) return srcObj.src;
    return '';
  }, []);

  return (
    <>
      <ItemOverviewProvider>
        <GbuItemOverviewPage
          nextItem={nextButton}
          previousItem={previousButton}
          onspNext={() => {
            fetchNextItem();
          }}
          onspPrevious={() => {
            fetchPreviousItem();
          }}
          onspGoToParent={navigateCallback}
          overview={
            <GbuItemOverview
              itemTitle={itemOverviewOneItem?.DisplayName as string}
              itemSubtitle={itemOverviewOneItem?.Title}
              badge={{
                text: itemOverviewOneItem?.BadgeText as string,
                status: itemOverviewOneItem?.BadgeStatus ?? BadgeStatus.default,
              }}
              avatar={{
                src: getImage(itemOverviewOneItem?.Index),
                initials: itemOverviewOneItem?.Initials ?? '',
              }}
            >
              <div slot="body">
                <div class={'oj-form'}>
                  <div class={'oj-flex'}>
                    <div class={'oj-flex-item'}>
                      <GbuLabel for="listName">List Name</GbuLabel>
                      <GbuInputText id="listName" readonly={true} value={itemOverviewOneItem?.ListName} />
                    </div>
                  </div>
                  <div class={'oj-flex'}>
                    <div class={'oj-flex-item'}>
                      <GbuLabel for="personId">PersonId</GbuLabel>
                      <GbuInputNumber id="personId" readonly={true} value={itemOverviewOneItem?.PersonId} />
                    </div>
                  </div>
                  <div class={'oj-flex'}>
                    <div class={'oj-flex-item'}>
                      <GbuLabel for="knownAs">Known As</GbuLabel>
                      <GbuInputText id="knownAs" readonly={true} value={itemOverviewOneItem?.KnownAs} />
                    </div>
                  </div>
                  <div class={'oj-flex'}>
                    <div class={'oj-flex-item'}>
                      <GbuLabel for="workEmail">Work Email</GbuLabel>
                      <GbuInputText id="workEmail" readonly={true} value={itemOverviewOneItem?.WorkEmail} />
                    </div>
                  </div>
                </div>
              </div>
            </GbuItemOverview>
          }
          main={
            <div class="oj-sm-padding-5x">
              <strong>Employee Name - {itemOverviewOneItem?.DisplayName}</strong>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 01: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 02: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 03: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 04: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 05: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 06: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 07: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 08: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 09: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 10: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 11: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 12: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 13: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 14: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 15: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
              <p class="oj-typography-body-lg oj-sm-padding-4x-top">
                Event 16: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...
              </p>
            </div>
          }
          translations={{
            goToParent: 'Back to parent',
          }}
        />
      </ItemOverviewProvider>
      <GbuInAppNavigationEnhanced
        visible={true}
        navigationData={inAppNavItemsDataProvider}
        selection={'item-overview'}
        onspSelectionChanged={handleInAppNavItemsClicked}
      />
    </>
  );
};

/**
 *  Item overview page wrapped in ItemOverviewProvider.
 *
 *  @returns JSX for the item overview page wrapped in ItemOverviewProvider.
 */
const ItemOverview: FunctionalComponent = () => {
  return (
    <ItemOverviewProvider>
      <ItemOverviewPage />
    </ItemOverviewProvider>
  );
};

export default ItemOverview;
