import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, MockedResponse } from 'msw';
import { USER_MOCK } from './user.const';

const userMemo = USER_MOCK;

/**
 * Handler for use
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getUser = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  return res(ctx.status(200), ctx.json(userMemo));
};

/**
 * Handler for user update
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const updateUser = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const data = await req.json();

  if (userMemo.extension) {
    userMemo.extension.aoDefaultView = data.value;
  }

  return res(ctx.status(200), ctx.json(userMemo));
};

/**
 * Handler for use
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getMyUserInfo = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  return res(ctx.status(200), ctx.json(userMemo));
};
