import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, ResponseFunction, MockedResponse } from 'msw';
import notifications from './notifications.json';
import { NOTIFICATIONS_FOR_LOAD_MORE } from './notification.const';
import { wipeNotifications, setNotificationReqParamsbyUrl } from './utils';
const data = !window['TESTING'] ? (window['LOAD_MORE'] ? NOTIFICATIONS_FOR_LOAD_MORE : notifications) : [];
/**
 * Handler for notifications
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getNotifications = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  // Adding if condition to stop generating mock notifications in Functional Test env
  if (!/true/.test(window['GBU_RAPID']?.FUNCTIONAL_TESTS)) {
    wipeNotifications();
  }

  if (/true/.test(window['GBU_RAPID']?.FUNCTIONAL_TESTS)) {
    setNotificationReqParamsbyUrl(req);
  }

  let notificationItems = data;
  const offset = req.url.searchParams.get('offset');
  const limit = req.url.searchParams.get('limit');
  const read = req.url.searchParams.get('read');

  if (read !== null && read !== 'undefined') {
    const status = Boolean(JSON.parse(read));
    notificationItems = notificationItems.filter((notification) => notification.read === status);
  }

  if (offset && limit) {
    const offsetNum = parseInt(offset, 10);
    notificationItems = [...notificationItems].splice(offsetNum, parseInt(limit, 10));
  }

  return res(ctx.status(200), ctx.json([...notificationItems]));
};

/**
 * Handler for notification by id
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getNotificationById = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  const { notificationId } = req.params;
  const dataIndex = data.findIndex((d) => d.gbuid === notificationId);

  return res(ctx.status(200), ctx.json(!window['TESTING'] ? data[dataIndex] : {}));
};

/**
 * Handler for notifications
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const putNotifications = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { notificationId } = req.params;
  const payload = await req.json();
  const dataIndex = data.findIndex((d) => d.gbuid === notificationId);
  data[dataIndex] = payload;

  return res(ctx.status(200), ctx.json(!window['TESTING'] ? data : []));
};

/**
 * Handler for notifications
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const deleteNotifications = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { notificationId } = req.params;

  const dataIndex = data.findIndex((d) => d.gbuid === notificationId);

  data[dataIndex]['status'] = 'deleted';
  data[dataIndex]['event']['Status'] = 'deleted';
  data[dataIndex]['read'] = true;
  return res(ctx.status(204));
};

/**
 * Handler for creating a new notification
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const createNotification = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const payload = await req.json();
  data.push(payload);

  return res(ctx.status(200), ctx.json(!window['TESTING'] ? data[data.length - 1] : []));
};
