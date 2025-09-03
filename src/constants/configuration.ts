export const configurationDefaults = {
  host: `${location.protocol}//${location.host}`,
  production: false,

  /**
   * Enables/ disables the MSWjs service worker
   * Service worker file location
   */
  MOCKS: 'enabled',
  SERVICE_WORKER_FILE: '/mockServiceWorker.js',

  /**
   * configuration: environment variables
   */
  CONFIG_ENV_VARS_ENDPOINT: '/config/env_vars',

  /**
   * Search and filter
   */
  SEARCH_FILTER_TENANT_ID: 'admintenant',
  SEARCH_FILTER_USER_ID: 'USER-ID',
  SEARCH_FILTER_USER_ROLE: 'all',
  SEARCH_FILTER_SERVICE_SEARCH: '/api/20220301/search/companydatabase/rapidsmartsearch',
  SEARCH_FILTER_SERVICE_RECENTSEARCHES: '/api/20220301/recentsearches/rapidsmartsearch',
  SEARCH_FILTER_CUSTOMER_ID: 'main',

  SAMPLE_FILTER_META_DATA: '/api/20220301/search/sample-filter-meta',

  /**
   * RDS Components
   */
  RDS_COMPONENTS_SEARCH: '/api/20220301/search/rdscomponents',
  RDS_COMPONENTS_RECENTSEARCHES: '/api/20220301/recentsearches/rdscomponents',

  /**
   * Create and edit
   */
  METADATA_ENDPOINT: '/metadata/20210801/',
  SIMPLE_CREATE_EDIT_DOCUMENT_ID: 'sce-2948-4aea-8a08-d53567e06d76',
  TRANSLATION_EXT_DOCUMENT_ID: 'extensibility-translation',
  ADVANCED_CREATE_EDIT_DOCUMENT_ID: 'ace-2948-4aea-8a08-d53567e06d76',
  ADVANCED_CREATE_EDIT_DEMOS: 'ace-2948-4aea-8a08-d53567e06d79,ace-2948-4aea-8a08-d53567e06d77,ace-2948-4aea-8a08-d53567e06d78',
  ADVANCED_CREATE_EDIT_ANCHOR_DOCUMENT_ID: 'ace-anchor-4aea-8a08-d53567e06d76',
  ADVANCED_CREATE_EDIT_UUID: 'grid_ace',
  /**
   * Dashboard
   */
  KPIS_DOCUMENT_ID: 'dashboard-kpis-3b0c-4e95-8c3a-d39c993a5a21',
  DASHBOARD_DATA_DOCUMENT_ID: 'dashboard-data-3b0c-4e95-8c3a-d39c993a5a23',

  /**
   * Dynamic Dashboard
   */
  DYNAMIC_DASHBOARD_DATA_DOCUMENT_ID: 'dynamic-dashboard-data-2d31-4c84-8403-2020570e7341',
  DYNAMIC_DASHBOARD_TILES_DOCUMENT_ID: 'dynamic-dashboard-tiles-2d31-4c84-8403-2020570e7342',

  /**
   * Add Tiles
   */
  TILES_DATA_DOCUMENT_ID: 'tiles-data-a713-4336-b588-66bffdf82890',
  TILES_PREVIEW_CONFIG_DOCUMENT_ID: 'tiles-preview-config-a713-4336-b588-66bffdf82891',
  TILES_PREVIEW_DATA_DOCUMENT_ID: 'tiles-preview-data-a713-4336-b588-66bffdf82892',

  /**
   * Menu Items
   */
  MENU_ITEMS_DOCUMENT_ID: 'menu-item-f625-46ae-ba57-aae143e41244',

  /**
   * Extensibility
   */
  EXTENSIBILITY_FORM_UUID: 'grid',
  /**
   * Employees
   */
  EMPLOYEES_DOCUMENT_ID: 'employee-fd2e-4ce9-9c2c-17dee3de7140',

  /**
   * Guided Process Resources
   */
  PERSONAL_INFORMATION_MOCK: 'guided-process-personal-information-8522b198-e4c0-4225-a08c-a4a33f717a5c',

  /**
   * Data Management Resources
   */
  DATA_MGMT_ROOT_DOCUMENT_ID: 'data-mgmt-root-ca4df2c1-4a28-4eaf-8228-0628d266a49e',

  // for other env, replace the value of the key-value pair in the following string with the actual doc id
  DATA_MGMT_NODE_DOCUMENT_ID: `{ "229":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a49f",
                                 "234":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a50f",
                                 "235":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a51f",
                                 "237":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a52f",
                                 "246":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a53f",
                                 "248":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a54f",
                                 "262":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a55f",
                                 "263":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a56f",
                                 "268":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a57f",
                                 "284":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a58f",
                                 "301":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a59f",
                                 "318":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a60f",
                                 "325":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a61f",
                                 "329":"data-mgmt-node-ca4df2c1-4a28-4eaf-8228-0628d266a62f" }`,

  DATA_MGMT_CONTROL_ELEMENTS_DOCUMENT_ID: 'data-mgmt-control-elements-ca4df2c1-4a28-4eaf-8228-0628d266a49g',

  /**
   * Ask Oracle
   */
  ASK_ORACLE_HOST: 'fastlane.snphxprshared1.gbucdsint02phx.oraclevcn.com',
  ASK_ORACLE_NAVIGATION_SEARCH: '/navigation/ask-oracle-navigation/20220701/navigation/search',
  ASK_ORACLE_NAVIGATION_HISTORY: '/navigation/ask-oracle-navigation/20220701/navigation/item/history',
  ASK_ORACLE_PRODUCT_MAP: '/navigation/ask-oracle-navigation/20220701/navigation/product-map',
  ASK_ORACLE_PRODUCT_MAP_APPLICATIONS: 'app1',

  /**
   * Endpoints
   */
  NOTIFICATIONS_ENDPOINT: '/notification/20210101/events',
  USER_ENDPOINT: '/userprofile/20220201/users/',
  USER_MY_INFO_ENDPOINT: '/userprofile/20220201/myself',

  /**
   * SaaS One Apex service endpoint
   */
  APEX_SERVICE_ENDPOINT: '/saasone/apex/saasone/',

  /**
   * User profile
   */
  USER_SERVICE_ID: '62b3f0fd-c70a-4342-a607-38a5621ea94b',
  USER_STRIPE_ID: 'idcs-1b6b04d716a24aa9b21af576efff1afd',

  /**
   * User credentials
   */
  USER_ID: '0025996f73814c73aaef186cae83b0cb', // fastlane test user id | DevServer: 1234
  USER_ROLES: 'user',
  USER_TENANT_ID: 'tenant1',
  USER_PARTNER_ID: 'partner1',
  USER_CUSTOMER_ID: 'a80c02b45d2643a79056fa691dcdbab4', // Customer ID DEV server

  /**
   * Foldout layout
   */
  FOLDOUT_LAYOUT_EMPLOYEES_DOCUMENT_ID: 'foldout-layout-employees-4aea-8a08-d53567e0670',
  FOLDOUT_LAYOUT_EMPLOYEE_DOCUMENT_ID:
    'foldout-layout-employee-4aea-8a08-d53567e0601,foldout-layout-employee-4aea-8a08-d53567e0602,foldout-layout-employee-4aea-8a08-d53567e0603,foldout-layout-employee-4aea-8a08-d53567e0604,foldout-layout-employee-4aea-8a08-d53567e0605,foldout-layout-employee-4aea-8a08-d53567e0606',
  FOLDOUT_LAYOUT_PANELS_DOCUMENT_ID: 'foldout-layout-panels-4aea-8a08-d53567e0671',

  /**
   * Translations
   */
  TRANSLATIONS_BASE_PATH: '',

  /**
   * User Profile Data
   */
  PRODUCT_NAME: 'RAPID',
  USER_DISPLAY_NAME: 'Roy Wood',
  APPLICATION_HELP_URL: 'http://www.oracle.com/help',
  COPYRIGHT_URL: 'http://www.oracle.com/copyright',
  AVATAR_INITIALS: 'RW',

  /**
   * Deployment and delivery
   */
  FUNCTIONAL_TESTS: false,

  ENABLE_SAAS_ONE: false,
  IDCS_URL: '',

  /**
   * Document Id for In App Navigation Items Mock Service
   */
  IN_APP_NAVIGATION_ITEMS_DOCUMENT_ID: 'in-app-navigation-items-a3023493-ab19-44b4-a1f4',

  /**
   * Mock endpoints for Managed Views
   */
  MANAGED_VIEWS_VIEWS_DATA_ENDPOINT: '/managed-views-views/',
  MANAGED_VIEWS_SEARCH_ENDPOINT: '/managed-views-search/',
  MANAGED_VIEWS_AUTOCOMPLETE_ENDPOINT: '/managed-views-autocomplete/',

  /**
   * Document ID for SectionEdit Mock Service
   */
  SECTION_EDIT_DOCUMENT_ID: 'section-edit-c4a51552-589e-457d-9495-a814fbc44d60',

  /**
   * Bottom Drawer
   */
  REQUISITIONS_ID_MOCK: 'bottom-drawer-requisitions-9bec0923-3c7e-44a0-b38d-65d8429c261c',
  PRODUCTS_MOCK: 'bottom-drawer-products-7301cb45-d1e9-4d46-87a2-15b611d28e8f',
  DEPARTMENTS_MOCK: 'bottom-drawer-departments-6aa54ab5-92a2-41b6-9d56-ff33974de549',

  /**
   * Document ID for VisualSpace Mock Service
   */
  VISUAL_SPACE_PAGE_LIST_ITEMS_DOCUMENT_ID: 'visual-space-page-list-items-bbce1e40-cc45-48f8-a0c0-5535dbb920ca',

  /**
   * Document ID for CreateEditDrawer Mock Service
   */
  CREATE_EDIT_DRAWER_DYNAMIC_FORMS_DOCUMENT_ID: 'create-edit-drawer-dynamic-forms-cd351f5d-45c1-4210-bcfd-42394dc32706',

  /**
   * GeneralOverview page Requisition Mock Service
   */
  GENERAL_OVERVIEW_PAGE_REQUISTION_DATA_DOCUMENT_ID: 'general-overview-page-requisition-data-c47c1dcf-6c8a-4477-94b6-0e23986fd8d2',

  /**
   * AppBar NavigationItems
   */
  APP_BAR_NAVIGATION_ITEMS_DOCUMENT_ID: 'app-bar-navigation-items-0822133e-8738-47d1-9817',

  /**
   * Guided Learning configuration
   */
  GUIDED_LEARNING_APP_ID: 'INPUT_ADD_ID_HERE',

  /*
   * Item Overview Employee Data
   */
  ITEM_OVERVIEW_EMPLOYEE_DATA_DOCUMENT_ID: 'item-overview-items-5ad78261-f7e8-4eea-9691',

  /**
   * Smart Search Page
   */
  SMART_SEARCH_PAGE_SEARCH_ENDPOINT: '/api/20220301/search/companydatabase/rapidsmartsearch/search',
  SMART_SEARCH_PAGE_AUTOCOMPLETE_ENDPOINT: '/api/20220301/search/companydatabase/rapidsmartsearch/autocomplete',

  /**
   * ConfigurationDrawer Page
   */
  CONFIGURATION_DRAWER_PAGE_DOCUMENT_ID: 'configuration-drawer-demo-275ab96e-e9af-4a9a-bc7f-cd622cd8034d',

  /**
   * DataAuthoring Page
   */
  DATA_AUTHORING_PAGE_DOCUMENT_ID: 'data-authoring-page-f1c34146-4284-4730-85ef-d0f086efcd39',
  DATA_AUTHORING_PAGE_CHART_DATA_DOCUMENT_ID: 'data-authoring-page-chart-data-f1c34146-4284-4730-85ef-d0f086efcd40',

  /**
   * ContextualInformationPopUp Page
   */
  CONTEXTUAL_INFORMATION_POPUP_PAGE_DOCUMENT_ID: 'contextual-information-pop-up-link-59fd47da-71c0-4814-94ad-60a639d54e92',
};
