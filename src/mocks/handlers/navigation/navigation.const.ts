import type { NavigationItem } from '@gbu/rapid-providers';

// proper typing for `itemUiId` will be addressed in RAPID 15
export const NAVIGATION_ITEMS_MOCK: (NavigationItem & { itemUiId: string })[] = [
  {
    label: 'Home',
    url: '/home',
    itemUiId: 'home',
    id: 'home',
    weight: 12,
    innerId: 'context-map|9hpyyoUB4z2qhFkNAelO',
    changeDate: '2023-01-19',
    additionalInfo: [
      {
        id: 'type',
        value: 'Default',
      },
    ],
    icon: 'oj-ux-ico-home',
  },
  {
    label: 'Dashboard',
    url: '/dashboard',
    itemUiId: 'dashboard',
    id: 'dashboard',
    weight: 10,
    innerId: 'context-map|dashboard-a8cea646-e57c-4811-8be0-aa4f6f8b7b3c',
    changeDate: '2023-01-19',
    icon: 'oj-ux-ico-dashboard-landing-page-template',
  },
  {
    label: 'Guided Process',
    url: '/guided-process',
    itemUiId: 'guided-process',
    id: 'guided-process',
    weight: 8,
    innerId: 'context-map|guided-process-a8cea646-e57c-4811-8be0-aa4f6f8b7b3c',
    changeDate: '2023-01-04',
    icon: 'oj-ux-ico-gantt-chart-page-template',
  },
  {
    label: 'Basic Page',
    url: '/basic',
    itemUiId: 'basic',
    id: 'basic',
    weight: 2,
    innerId: 'context-map|basic-cdc7c249-6d29-417b-a5fb-608d3b1a193e',
    changeDate: '2023-01-19',
    icon: 'oj-ux-ico-template',
    additionalInfo: [
      {
        id: 'subtitle',
        value: 'with Page Header',
      },
      {
        id: 'update',
        value: 'Updated',
      },
      {
        id: 'version',
        value: 'v13.3.0',
      },
    ],
  },
  {
    label: 'Smart Search Page - Simple',
    url: '/smart-search-page-simple',
    itemUiId: 'smart-search-page-simple',
    id: 'smart-search-page-simple',
    weight: 6,
    innerId: 'context-map|search-page-simple-gbu-service-9d62f0a7-29e2-408a-abb6-923218d819fe',
    changeDate: '2023-01-04',
    icon: 'oj-ux-ico-smart-filter-and-search-template',
    additionalInfo: [
      {
        id: 'update',
        value: 'New filter demos',
      },
    ],
  },
];

export const ADDITIONAL_ITEMS_FOR_TEST: (Omit<NavigationItem, 'id'> & { itemUiId: string })[] = [
  {
    label: 'TEST_Guided Process',
    url: '/guided-process1',
    itemUiId: 'guided-process',
    weight: 8,
    innerId: 'context-map|guided-process-a8cea646-e57c-4811-8be0-aa4f6f8b7b3c',
    changeDate: '2023-01-04',
    icon: 'oj-ux-ico-gantt-chart-page-template',
  },
];

export const IN_APP_NAVIGATION_ITEMS = [
  {
    badgeValue: 9,
    id: 'basic',
    label: 'Basic',
    icon: 'oj-ux-ico-notification',
  },
  {
    badgeValue: 9,
    id: 'smart-search-page-simple',
    label: 'Smart Search Page - Simple',
    icon: 'oj-ux-ico-notification',
  },
  {
    badgeValue: 9,
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'oj-ux-ico-notification',
  },
  {
    badgeValue: 9,
    id: 'guided-process',
    label: 'Guided Process',
    icon: 'oj-ux-ico-notification',
  },
];
