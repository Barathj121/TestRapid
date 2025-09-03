import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, ResponseFunction, MockedResponse } from 'msw';
import { NAVIGATION_ITEMS_MOCK, IN_APP_NAVIGATION_ITEMS } from './navigation.const';
import type { NavigationItem } from '@gbu/rapid-providers';
import { PRODUCT_MAP } from './documents/productMap.const';

/**
 * Handler for navigation
 *
 * @param additionalItems - the mock service runs in test mode or not
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getNavigation = async (
  additionalItems: NavigationItem[] | undefined,
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  let navigationItems = NAVIGATION_ITEMS_MOCK;
  const { query } = await _req.json();
  const offset = _req.url.searchParams.get('offset');
  const limit = _req.url.searchParams.get('limit');

  if (query && query !== '') {
    navigationItems = navigationItems.filter((navItem) => navItem.label.toLowerCase().includes(query.toLowerCase()));
  }

  if (offset && limit) {
    const offsetNum = parseInt(offset, 10);
    navigationItems = [...navigationItems].splice(offsetNum, parseInt(limit, 10));

    /**
     * This code should be removed as soon as we have more than 20 items in our navigation
     */
    if (offsetNum >= 18 && offsetNum <= 20 && additionalItems) {
      navigationItems.push(...additionalItems);
    }
  }

  return res(
    ctx.status(200),
    ctx.json({
      navigationItems,
    })
  );
};

/**
 * Handler for creating a history item.
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const createHistoryItem = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  return res(
    ctx.status(200),
    ctx.json({
      status: 'CREATED',
      id: 'yBxuyoUBkrBYWDdsx1OJ',
    })
  );
};

/**
 * Handler for getting the product map
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getProductMap = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  return res(ctx.status(200), ctx.json(PRODUCT_MAP));
};

/**
 * Handler for InAppNavigation Items
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getInAppNavigationItems = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  return res(ctx.status(200), ctx.json(IN_APP_NAVIGATION_ITEMS));
};
