import type { GbuUser } from '@gbu/rapid-models';

export const USER_MOCK: GbuUser = {
  id: '0025996f73814c73aaef186cae83b0cb',
  isFederatedUser: false,
  active: true,
  displayName: 'Jane Smith',
  name: {
    givenName: 'Jane',
    familyName: 'Smith',
    formatted: 'Jane Smith',
  },
  userName: 'jane.smith',
  emails: [
    {
      verified: true,
      primary: true,
      secondary: false,
      value: 'rafael.huerta@oracle.com',
      type: 'work',
    },
    {
      verified: true,
      primary: false,
      secondary: false,
      value: 'sreenivas.muppalla@oracle.com',
      type: 'recovery',
    },
  ],
  extension: {
    aoDefaultView: 'custom',
  },
};
