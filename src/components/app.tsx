import { type FunctionalComponent, render } from 'preact';
import { Suspense, lazy } from 'preact/compat';
import { HashRouter, Navigate, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import {
  DirtyDataDialogResponse,
  useApplication,
  useConfiguration,
  useDirtyData,
  useRouting,
  RapidProviders,
  insertAfterProvider,
} from '@gbu/rapid-providers';
import { HistoryRouter } from '@gbu/rapid-routing';
import { withLazySuspense, GbuSuspenseFallback, type GbuAskOracleProductMapProps, GbuMessageUnsavedChanges } from '@gbu/rapid-components';
import { createBrowserHistory } from 'history';
import { whenDocumentReady } from 'ojs/ojbootstrap';
import { configurationDefaults } from '../constants/configuration';
import { ExtensibilityProvider, useExtensibility } from '@gbu/rapid-extensibility';

import type {
  FunctionProps,
  GbuAskOracleNavigationListProps,
  GbuAskOracleNotificationsProps,
  GbuAskOracleProps,
  GbuAskOracleSearchProps,
  GbuAskOracleUserProfileProps,
  GbuPillarThemeProps,
} from '@gbu/rapid-models';

const GbuPillarTheme = withLazySuspense<GbuPillarThemeProps>(() => import('./externals/PillarTheme'));
const history = createBrowserHistory();

// Custom pages
const Basic = lazy(() => import('./pages/Basic/Basic'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const GuidedProcess = lazy(() => import('./pages/GuidedProcess/GuidedProcess'));
const Home = lazy(() => import('./pages/Home/Home'));
const SmartSearchPageSimple = lazy(() => import('./pages/SmartSearchPage/simple/SmartSearchPage'));

// Components
const AppBar = withLazySuspense(() => import('./externals/AppBar/AppBar'));
const GbuAskOracleEnhanced = withLazySuspense<GbuAskOracleProps>(() => import('./externals/AskOracle'));
const GbuAskOracleNavigationListEnhanced = withLazySuspense<GbuAskOracleNavigationListProps>(() => import('./externals/AskOracleNavigationList'));
const GbuAskOracleNotificationsEnhanced = withLazySuspense<GbuAskOracleNotificationsProps>(() => import('./externals/AskOracleNotifications'));
const GbuAskOracleProductMap = withLazySuspense<FunctionProps<GbuAskOracleProductMapProps>>(() => import('./externals/AskOracleProductMap'));
const GbuAskOracleSearchEnhanced = withLazySuspense<GbuAskOracleSearchProps>(() => import('./externals/AskOracleSearch'));
const GbuAskOracleUserProfileEnhanced = withLazySuspense<GbuAskOracleUserProfileProps>(() => import('./externals/AskOracleUserProfile'));

/**
 *  Example app component for RAPID applications.
 *
 *  @returns JSX for the root of the applications.
 */
export const App: FunctionalComponent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, setMode } = useExtensibility();
  const configuration = useConfiguration(configurationDefaults);

  const { setIsDirtyDataDialogOpen, isDirtyDataDialogOpen, setResponse } = useDirtyData();

  useRouting({
    location,
    /**
     * Executed any time the app bar or ask oracle changes navigation.
     *
     * @param route The route being changed.
     */
    onRouteChange: (route) => {
      navigate(route.id);
    },
  });

  const { navigationStyle } = useApplication({
    layout: 'fixedWidth',
    mode: 'light',
    pillar: 'gbu',
  });

  return (
    <GbuPillarTheme>
      <div id="appContainer" class="oj-web-applayout-page">
        {'classic' === navigationStyle && <AppBar />}
        <GbuAskOracleEnhanced
          displayOptions={{
            visible: mode === 'view',
          }}
          onojSpAskOracleEditPageAction={() => setMode(mode === 'view' ? 'edit' : 'view')}
          askOracleSearch={<GbuAskOracleSearchEnhanced placeholder={['"Guided Process"', '"Dashboard"', '"Item Overview"']} />}
          askOracleNavigation={
            <GbuAskOracleNavigationListEnhanced
              displayOptions={{
                punchOutIcon: true,
              }}
            />
          }
          askOracleNotification={<GbuAskOracleNotificationsEnhanced />}
          askOracleUserProfile={
            <GbuAskOracleUserProfileEnhanced
              onojSpAskOracleUpSignOut={() => {
                // if env var GBU_RAPID_PUBLIC_IDCS_URL is set, use that URL to log out
                const idcsUrl = configuration.IDCS_URL;
                if (idcsUrl) {
                  window.location.href = `${idcsUrl}/oauth2/v1/userlogout`;
                }
              }}
            />
          }
          askOracleCustom={<GbuAskOracleProductMap />}
        >
          <Suspense fallback={<GbuSuspenseFallback />}>
            <Routes>
              <Route path="/" element={<Navigate to={'/home'} />} />
              <Route path="/basic" element={<Basic />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/guided-process/*" element={<GuidedProcess />} />
              <Route path="/home" element={<Home />} />
              <Route path="/smart-search-page-simple" element={<SmartSearchPageSimple />} />
            </Routes>
          </Suspense>
        </GbuAskOracleEnhanced>
        <GbuMessageUnsavedChanges
          openDialog={isDirtyDataDialogOpen}
          display={'discard'}
          onojSpDiscardChanges={() => {
            setResponse(DirtyDataDialogResponse.Discard);
            setIsDirtyDataDialogOpen(false);
          }}
          onojSpCancel={() => {
            setResponse(DirtyDataDialogResponse.Cancel);
            setIsDirtyDataDialogOpen(false);
          }}
        />
      </div>
    </GbuPillarTheme>
  );
};

whenDocumentReady().then(() => {
  render(
    <HistoryRouter history={history} Router={HashRouter}>
      <RapidProviders
        enabledProviders={insertAfterProvider(['ExtensibilityProvider'], 'MessageProvider')}
        customProviders={{
          ExtensibilityProvider: {
            component: ExtensibilityProvider,
          },
        }}
        providersProps={{
          ConfigurationProvider: {
            defaultConfiguration: configurationDefaults,
            /**
             * Function that load configuration from webpack dev server config environment variable endpoint.
             *
             * By default, webpack will inject the environment variables into the index.html.
             * The example code below can be enabled to instead retrieve them as JSON from a webpack dev server endpoint,
             * which is available when running via `npm run start`.
             *
             * For non-dev environments, the URL should point to a live endpoint that does not rely on webpack's dev server.
             */
            // getConfiguration: async () => {
            //   const url = new URL(`${configurationDefaults.host}${configurationDefaults.CONFIG_ENV_VARS_ENDPOINT}`);
            //   const responseData = await fetch(url, {
            //     method: 'GET',
            //     mode: 'cors',
            //     headers: {
            //       'Content-Type': 'application/json',
            //     },
            //   });

            //   if (!responseData.ok) {
            //     throw Error(`Config service: get config data request failed. Error: ${responseData.statusText}`);
            //   }

            //   return await responseData.json();
            // },
          },
          /**
           * MockServiceWorkerProvider props
           *
           * @param configuration provided by ConfigurationProvider
           * @returns props for MockServiceWorker
           */
          MockServiceWorkerProvider: (configuration) => ({
            fallback: <GbuSuspenseFallback />,
            enable: configuration.MOCKS === 'enabled',
            /**
             * startMockServiceWorker
             */
            startMockServiceWorker: async () => {
              const { worker } = await import('../mocks/browser');
              await worker.start({
                onUnhandledRequest: 'bypass',
              });
            },
          }),
          /**
           * UserProfileProvider props
           *
           * @param configuration provided by ConfigurationProvider
           * @returns props for UserProfileProvider
           */
          UserProfileProvider: (configuration) => ({
            aboutInformation: [
              {
                label: configuration.PRODUCT_NAME,
                value: `Version ${__VERSION__}`,
              },
              {
                label: 'Spectra',
                value: `Version ${__SPECTRA_VERSION__}`,
              },
              {
                label: 'JET',
                value: `Version ${__JET_VERSION__}`,
              },
            ],
            userDisplayName: configuration.USER_DISPLAY_NAME,
            applicationHelpUrl: configuration.APPLICATION_HELP_URL,
            copyrightUrl: configuration.COPYRIGHT_URL,
            avatar: configuration.AVATAR,
          }),
        }}
      >
        <App />
      </RapidProviders>
    </HistoryRouter>,
    document.querySelector('#gbu-app-root') as Element
  );
});
