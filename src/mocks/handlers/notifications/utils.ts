import { faker } from '@faker-js/faker';
import data from './notifications.json';

/**
 * generate mock Notification
 *
 * @returns notification
 */
export const generateNotification = (): Record<string, unknown> => {
  const name = `${faker.name.firstName()} ${faker.name.lastName()}`;
  const random = Math.floor(Math.random() * 2);
  const status = ['NEW', 'UNREAD'][random];
  const action = ['Approve', 'dismiss'][random];
  const fakeId = faker.database.mongodbObjectId();
  const [created] = faker.date.betweens('2023-01-03T17: 13: 08+0000', '2023-12-03T17: 13: 08+0000', 1);
  const summary = `${faker.lorem.sentence(4)}`;
  const notification: Record<string, unknown> = {
    gbuid: `gbuid.event.${fakeId}`,
    user: name,
    ttl: 60 * 60, // one hour
    status,
    created, //"2023-05-03T17: 13: 08+0000",
    active: true,
    flag: false,
    read: false,
    event: {
      Status: status,
      MessageId: `gbuid_event_${fakeId}`,
      MessageSummary: summary,
      TaskCreator: name,
      MessageCreationDate: new Date(created).getTime(),
      TaskDetailsAvailableFlag: true,
      action,
      details: {
        page: 'approvals',
        params: 'zzz',
      },
      toasterData: {
        name,
        isApprovable: true,
        isNavigatable: true,
        _details: {
          page: 'approvals',
          params: 'zzz',
        },
      },
    },
  };
  return notification;
};

let id: number;
/**
 * wait
 *
 * @param milliseconds milliseconds
 * @returns Promise
 */
const wait = (milliseconds): Promise<number> => {
  clearTimeout(id);
  return new Promise((resolve) => {
    id = setTimeout(resolve, milliseconds);
  });
};

/**
 * add Mock Notifications
 *
 */
export const addMockNotifications = async (): Promise<void> => {
  const regex = new RegExp(/^READ|deleted$/);
  const _data = [...data].filter((v) => {
    return !regex.test(v.status);
  });
  if (_data.length < 10) {
    const newNotification = await generateNotification();
    await wait(5000);
    const dataNew = data as Record<string, unknown>[];
    dataNew.push(newNotification);
  }
};

/**
 * wipe Notifications
 *
 */
export const wipeNotifications = (): void => {
  if (data.length >= 10) {
    const regex = new RegExp(/^READ|deleted$/);
    const dataIndex = data.findIndex((d) => regex.test(d.status));
    if (dataIndex === -1) {
      return;
    }
    data.splice(dataIndex, 1);
  }
};

/**
 * setNotificationReqParamsbyUrl
 *
 * @param req req
 */
export const setNotificationReqParamsbyUrl = (req): void => {
  /**
   * This enables notifications in FT num of notifications
   */
  const queryString = window.location.hash.includes('?') ? new URLSearchParams(window.location.hash.split('?')[1]) : null;
  if (queryString?.has('cy.notifications')) {
    const len = queryString.get('cy.notifications') ?? data.length.toString();
    ['offset', 'limit', 'read'].forEach((key) => {
      const mutation = req.url.searchParams.has(key) ? 'set' : 'append';
      req.url.searchParams[mutation](key, { offset: '0', limit: len, read: undefined }[key]);
    });
  }
};
