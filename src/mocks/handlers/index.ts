import { rest } from 'msw';
import { getTilesData } from './addTilesView/addTilesViewData';
import { getTilePreviewConfig } from './addTilesView/tilePreviewConfig';
import { getTilePreviewData } from './addTilesView/tilePreviewData';
import { getMenuItemData, getMenuItemsData } from './collectionDetail/menuItems';
import { getDashboardData } from './dashboard/getDashboardData';
import { getDashboardTiles } from './dashboard/getDashboardTiles';
import { getDataManagementChildData, getDataManagementControlElements, getDataManagementData } from './dataManagement/getDataManagementData';
import { getAllEmployee, getEmployeeById, getFoldoutLayoutPanel } from './foldoutLayout/index';
import { getChartData } from './getChartData';
import { getKpiData } from './getKpis';
import { getNotifications, putNotifications, deleteNotifications, getNotificationById, createNotification } from './notifications/gbuNotifications';
import { FUNCTIONAL_TEST_OVERRIDES } from './index.functional';
import { createHistoryItem, getNavigation, getProductMap, getInAppNavigationItems } from './navigation/navigation';
import { postGuidedProcess } from './postGuidedProcess';
import {
  getRecentSearches,
  getRecommendedFilters,
  getSuggestionAutocomplete,
  postFilterAggregates,
  postSearchFilter,
} from './searchFilter/searchFilterHandler.endpoint';
import { getEmployees } from './welcome/employees';
import { getMetadataService, putMetadataService } from './metadataService/metadataService';
import { getMyUserInfo, getUser, updateUser } from './user/user';
import { getExtensibilityDataSourceByLocale } from './extensibility/translations';

export let handlers = [
  /**
   * Notification
   */
  rest.get('/notification/20210101/events', getNotifications),
  rest.get('/notification/20210101/events/:notificationId', getNotificationById),
  rest.put('/notification/20210101/events/:notificationId', putNotifications),
  rest.delete('/notification/20210101/events/:notificationId', deleteNotifications),
  rest.post('/notification/20210101/events/', createNotification),

  /**
   * User profile service
   */
  rest.get('/userprofile/20220201/users/*', getUser),
  rest.get('/userprofile/20220201/myself*', getMyUserInfo),
  rest.patch('/userprofile/20220201/*', updateUser),

  /**
   * Extensibility service
   */
  rest.get('/extensibility/listview', getExtensibilityDataSourceByLocale),

  /**
   * Dashboard
   */
  rest.get('/charts', getChartData),
  rest.get('/kpis', getKpiData),

  /**
   * Welcome
   */
  rest.get('/employees', getEmployees),

  /**
   * Guided Process
   */
  rest.post('/project', postGuidedProcess),

  /**
   * Dynamic Dashboard
   */
  rest.get('/dashboard/tiles', getDashboardTiles),
  rest.get('/dashboard/data', getDashboardData),

  /**
   * Add Tiles View
   */
  rest.get('/add-tiles/preview-config', getTilePreviewConfig),
  rest.get('/add-tiles/preview-data', getTilePreviewData),
  rest.get('/add-tiles/tiles-data', getTilesData),

  /**
   * Metadata service advanced create/edit
   */
  rest.get('/metadata/20210801/documents/:id', getMetadataService),
  rest.get('/metadata/20210801/documents/:id/:metadata', getMetadataService),
  rest.put('/metadata/20210801/documents/:id', putMetadataService),
  rest.put('/metadata/20210801/documents/:id/:metadata', putMetadataService),

  /**
   * Collection Detail
   */
  rest.get('/api/menu-items', getMenuItemsData),
  rest.get('/api/menu-items/:id', getMenuItemData),

  /**
   * Navigation
   */

  rest.post('/navigation/ask-oracle-navigation/20220701/navigation/search', getNavigation.bind(this, undefined)),
  rest.post('/navigation/ask-oracle-navigation/20220701/navigation/item/history/:innerId', createHistoryItem),
  rest.get('/navigation/ask-oracle-navigation/20220701/navigation/product-map', getProductMap),

  /**
   * Data management
   */
  rest.get('/data-management/:offset', getDataManagementData),
  rest.get('/data-management/:id/children', getDataManagementChildData),
  rest.get('/data-management/:id/control-elements', getDataManagementControlElements),

  /**
   * Foldout Layout
   */
  rest.get('/foldout-layout', getFoldoutLayoutPanel),
  rest.get('/foldout-layout/employee', getEmployeeById),
  rest.get('/foldout-layout/all-employee', getAllEmployee),

  /**
   * InAppNavigation Items
   */
  rest.get('/in-app-navigation/items', getInAppNavigationItems),
];

/***
 *  mock service for functional test packages/rapid-app/cypress/e2e/page-template/search-filter-mock-server2.cy.ts
 *  against packages/rapid-app/src/components/pages/SearchFilterServiceMock/SearchFilterServiceMock.tsx
 */
if (!window['GBU_RAPID']?.SKIP_SEARCH_MOCK) {
  const searchHandlers = [
    rest.get('/suggestions', getSuggestionAutocomplete),
    rest.post('/recommendedFilter', getRecommendedFilters),
    rest.post('/search', postSearchFilter),
    rest.post('/aggregate', postFilterAggregates),
    rest.get('/recent', getRecentSearches),
  ];
  handlers = [...handlers, ...searchHandlers];
}

/***
 * mock service for functional test packages/rapid-app/cypress/e2e/page-template/search-filter-gbu-service-immu.cy.ts
 * against packages/rapid-app/src/components/pages/SmartSearchFilter/SmartSearchFilter.tsx
 */
handlers = [...handlers, ...FUNCTIONAL_TEST_OVERRIDES];
