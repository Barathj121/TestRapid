import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, MockedResponse } from 'msw';

/**
 * Handler for Guided Process post request
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const postGuidedProcess = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  console.info('Request: ', req.json());
  return res(ctx.status(200));
};
