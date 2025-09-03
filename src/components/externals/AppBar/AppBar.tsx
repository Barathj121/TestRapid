import './AppBar.css';
import type { TranslationConfig } from '@gbu/rapid-models';
import {
  type NavigationListItem,
  useArrayTreeDataProvider,
  useNavigation,
  useRouting,
  useTranslations,
  useApplication,
  useUserProfile,
  useConfiguration,
  useGbuMetadataService,
} from '@gbu/rapid-providers';
import type { VNode } from 'preact';
import { useState, useEffect, useCallback, useRef } from 'preact/hooks';
import type { ojNavigationList } from 'ojs/ojnavigationlist';
import {
  type AppBarActionProps,
  type ApplicationButtonStyleProps,
  type LogoProps,
  type NavigationMenuProps,
  type NotificationProps,
  GbuNavigationList,
  GbuAppBar,
  type GbuAppBarTranslations,
} from '@gbu/rapid-components';
import { GbuDrawerPopup, GbuInputSearch } from '@gbu/rapid-components';
import { configurationDefaults } from '../../../constants/configuration';

/**
 * The type literal used for the navigation item renderer
 */
type ItemContext = ojNavigationList.ItemContext<string, NavigationListItem>;

const translationConfig: TranslationConfig<Required<GbuAppBarTranslations>> = {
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
  fetchLanguageTranslations: (lang: 'en-us' | 'es-MX' | 'fr') => import(`./resources/nls/${lang}/app-bar-i18n`),
  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('./resources/nls/app-bar-i18n'),
};

const appBarActions: AppBarActionProps[] = [
  {
    actionId: 'action_1',
    display: 'all',
    label: 'App Bar Action',
    /**
     * Stub for the onAppBarAction
     *
     * @param event The event dispatched
     */
    onAppBarAction: (event) => {
      console.log(event);
    },
    chroming: 'borderless',
  },
];

const applicationMenuProps: ApplicationButtonStyleProps = {
  style: 'button',
  applicationName: 'GBU 007',
  applicationNameAction: {
    actionId: 'menuAction_1',
    chroming: 'half',
    label: 'Menu Action 1',
    icon: 'oj-ux-ico-alarm-clock oj-menu-item-icon',
  },
  /**
   * Action triggered when a menu item is clicked
   *
   * @param event The event dispatched by the menu
   */
  onApplicationMenuAction: (event) => {
    console.log(event);
  },
};

/**
 * Template renderer for navigation items.
 *
 * @param item The ItemContext containing the data to render
 * @returns VNode
 */
function renderNavigationItem(item: ItemContext): VNode {
  const data = item.data as NavigationListItem;
  return (
    <li key={data.id} title={data.label} id={`${data.id}-page`}>
      <a class="oj-gbu-comp-nav-list-link-item-anchor" href="javascript:void(0);">
        <span class="oj-gbu-comp-nav-list-label oj-line-clamp-2">{data.label}</span>
      </a>
    </li>
  );
}

/**
 *  Data type from MetaDataService
 */
export type NavigationItemsResponseData = {
  navigationItems: NavigationListItem[];
};

/**
 * An appbar implementation with translations
 * for the logo.
 *
 * @returns VNode
 */
export const GbuAppBarWrapper = (): false | VNode => {
  const { translations, loading } = useTranslations(translationConfig);
  const { navigationList, setNavigationList } = useNavigation();
  const { currentPageId, onRouteChange } = useRouting();
  const { theme, navigationStyle, pillar } = useApplication();
  const navigationDataProvider = useArrayTreeDataProvider(navigationList.length ? navigationList : [], { keyAttributes: 'id' });
  const [isOpen, setIsOpen] = useState(false);
  const { userProfile } = useUserProfile();
  const appbarRef = useRef<HTMLDivElement>(null);
  const configuration = useConfiguration(configurationDefaults);
  const { getMetadata } = useGbuMetadataService();

  /**
   * closeDrawer
   */
  const closeDrawer = useCallback(() => setIsOpen(false), [setIsOpen]);

  useEffect(() => {
    (async () => {
      const response = await getMetadata<NavigationItemsResponseData>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: `${configuration.APP_BAR_NAVIGATION_ITEMS_DOCUMENT_ID}`,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      setNavigationList(response.navigationItems);
    })();
    const appbarRefCurrent = appbarRef.current;
    if (isOpen && appbarRef.current) {
      appbarRefCurrent?.addEventListener('click', closeDrawer, { once: true });
    }
    return () => {
      appbarRefCurrent?.removeEventListener('click', closeDrawer);
    };
  }, [isOpen, closeDrawer, getMetadata, configuration, setNavigationList]);

  let appBarTheme: 'light' | 'dark' | 'lilac' = 'light';

  /**
   *  Using pillar prop in if as useApplication() hook now using pillar prop to configure theme of the application.
   *
   *  @deprecated theme is being used here as a fallback.
   */
  if (pillar === 'cx' || theme === 'plum') {
    appBarTheme = 'dark';
  } else if (pillar === 'gbu' || theme === 'lilac') {
    appBarTheme = 'lilac';
  }

  const logoProps: LogoProps = {
    logoStyle: 'wideLogo',
    logoDisplayType: 'icon',
    translations: {
      menuBarAriaLabel: translations.menuBarAriaLabel,
      oracleLogoDescription: translations.oracleLogoDescription,
    },
  };

  const notificationsProps: NotificationProps = {
    notificationIconProps: {
      label: 'Notifications',
      chroming: 'borderless',
      notificationsCount: 100,
      /**
       * function triggered when the notification icon is clicked
       *
       * @param event The event dispatched by the notification icon
       */
      onNotificationClick: (event) => {
        console.log(event);
      },
      translations: {
        notificationAriaLabel: translations.notificationAriaLabel,
        notificationCountLabel: translations.notificationCountLabel,
      },
    },
  };

  const navigationMenu: NavigationMenuProps = {
    /**
     * Action triggered when the nav menu is clicked.
     */
    menuActuated: () => {
      setIsOpen((open) => !open);
    },
    isOpen,
    label: 'Navigation Menu',
    icon: 'oj-ux-ico-menu',
    closeIcon: 'oj-ux-ico-close',
  };

  if (navigationStyle !== 'classic') {
    return <></>;
  }

  return !loading ? (
    <>
      <GbuDrawerPopup
        opened={isOpen}
        id={'gbu-app-bar-navigation'}
        aria-label="drawer popup"
        onEscape={() => {
          setIsOpen(false);
        }}
        onBackgroundAction={() => {
          setIsOpen(false);
        }}
      >
        <GbuNavigationList
          data={navigationDataProvider}
          class={'oj-navigationlist-item-text-wrap'}
          aria-label={'Navigation List'}
          selection={currentPageId}
          role={'navigation'}
          onojBeforeSelect={(event) => {
            const id = event.detail.key;
            if (id) {
              onRouteChange({ id });
            }
            setIsOpen(false);
          }}
        >
          <template slot="itemTemplate" render={(item) => renderNavigationItem(item)} />
        </GbuNavigationList>
      </GbuDrawerPopup>

      <header role="banner" class="oj-web-applayout-header oj-gbu-comp-app-bar-header oj-gbu-sticky-header" data-testid="sticky-appbar">
        <GbuAppBar
          ref={appbarRef}
          navigationMenu={{ ...navigationMenu }}
          gbuAskOracleUserProfileProps={userProfile}
          userDefinedCenterContent={<GbuInputSearch aria-label={'App Bar Search'} />}
          appBarActions={appBarActions}
          applicationMenu={applicationMenuProps}
          notifications={notificationsProps}
          logo={logoProps}
          theme={appBarTheme}
          translations={translations}
          skipLinkId="#gbu-app-bar-main-content"
        />
      </header>
    </>
  ) : (
    <></>
  );
};

export default GbuAppBarWrapper;
