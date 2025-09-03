import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader, useGbuMetadataService, useConfiguration, useArrayDataProvider, useRouting } from '@gbu/rapid-providers';
import { GbuWelcomePage } from '@gbu/rapid-pages';
import { GbuEmptyState, GbuInAppNavigationEnhanced, GbuInputSearch, GbuMessages } from '@gbu/rapid-components';
import journeymanImage from '../../../images/welcome/JourneyHeader-Collaboration_ART.png';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { useEffect, useState } from 'preact/hooks';
import type {
  GbuInAppNavigationItems,
  GbuInAppNavigationItemsResponseData,
  GbuWelcomePageDisplayOptions,
  GbuWelcomePageTranslation,
} from '@gbu/rapid-models';
import { configurationDefaults } from '../../../constants/configuration';

/**
 *  Data type from MetaDataService
 */
export type EmployeeResponseData = {
  data: [];
};

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const Welcome: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [employees, setEmployees] = useState([]);
  const [toastMessage, setToastMessage] = useState<object[]>([]);
  const { onRouteChange } = useRouting();
  const [inAppNavItems, setInAppNavItems] = useState<GbuInAppNavigationItems[]>([]);
  const inAppNavItemsDataProvider = useArrayDataProvider<GbuInAppNavigationItems>(inAppNavItems, { keyAttributes: 'id' });

  const toastMessagesData = {
    id: 'confirmation1',
    severity: 'confirmation',
    summary: 'New search item selected!',
  };
  usePageHeader({
    pageTitle: 'Welcome to GBU JET Foundation',
    showHeader: false,
  });

  usePage({
    id: 'welcome',
    layout: 'fixedWidth',
  });

  useEffect(() => {
    // Initialize the test data
    (async () => {
      const response = await getMetadata<EmployeeResponseData>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: `${configuration.EMPLOYEES_DOCUMENT_ID}`,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });

      setEmployees(response.data);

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
    })();
  }, [configuration, getMetadata]);

  const translation: GbuWelcomePageTranslation = { inFlowBack: 'inFlowBack string from translation' };

  const displayOptions: GbuWelcomePageDisplayOptions = { inFlowBack: true, imageStretch: 'none' };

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
      <GbuWelcomePage
        backgroundColor={'dark-plum'}
        displayOptions={displayOptions}
        illustrationForeground={journeymanImage}
        overlineText="GBU Architecture Services"
        translations={translation}
        descriptionText="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        search={
          <GbuInputSearch
            onvalueChanged={() => {
              setToastMessage([]);
              requestAnimationFrame(() => {
                setToastMessage([toastMessagesData]);
              });
            }}
            suggestions={new ArrayDataProvider(employees, { keyAttributes: 'EMPLOYEE_ID', textFilterAttributes: ['label'] })}
          />
        }
      >
        <GbuEmptyState
          displayOptions={{ layout: 'fullPage' }}
          primaryText={'No results found for search'}
          secondaryText={'This is an example of the empty state component. Perform a search to see the messages toast component.'}
        />
        {toastMessage.length > 0 && (
          <GbuMessages position={{}} messages={toastMessage} display="notification" displayOptions={{ category: 'header' }} />
        )}
      </GbuWelcomePage>
      <GbuInAppNavigationEnhanced
        visible={true}
        navigationData={inAppNavItemsDataProvider}
        selection={'welcome'}
        onspSelectionChanged={handleInAppNavItemsClicked}
      />
    </>
  );
};

export default Welcome;
