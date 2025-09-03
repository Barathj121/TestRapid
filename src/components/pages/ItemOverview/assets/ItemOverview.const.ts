import type { BadgeStatus } from 'oj-sp/common/badge';

/**
 * Data type for ItemOverview One Item
 */
export type ItemDataType = {
  Index: number;
  PersonId: number;
  PersonNumber: string;
  LastName: string;
  FirstName: string;
  Title: string;
  KnownAs: string;
  DisplayName: string;
  ListName: string;
  OrderName: string;
  WorkEmail: string;
  Content: string;
  BadgeStatus: BadgeStatus;
  BadgeText: string;
  Initials: string;
};

/**
 * Data type for ItemOverview mock service response
 */
export type ItemOverviewMockServiceResponseType = {
  items: ItemDataType[];
};

/**
 * Type for Next/Previous Button
 */
export type NavigationButton =
  | {
      id: string;
      label: string;
    }
  | undefined;
