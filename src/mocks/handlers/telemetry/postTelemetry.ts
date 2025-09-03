import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

/**
 * Handler for telemetry token requests
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const postTelemetryTrace = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(204));
