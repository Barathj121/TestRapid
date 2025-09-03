import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';
import { TELEMETRY_TOKEN, TOKEN_TYPE, USER_GUID } from './telemetryConsts';

/**
 * body getter
 *
 * @param _req request passed thorugh in case logic is added to the mock in the future
 * @returns response object
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getBody = (_req: RestRequest<PathParams>): { [key: string]: string | number } => ({
  access_token: TELEMETRY_TOKEN,
  expires_in: 60 * 60,
  token_type: TOKEN_TYPE,
});
const getHeaders = {
  idcs_user_id: USER_GUID,
};
/**
 * Handler for telemetry token requests
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getTelemetryToken = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(getBody(req)), ctx.set(getHeaders));
