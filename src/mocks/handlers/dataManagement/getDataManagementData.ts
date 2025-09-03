import type { DefaultBodyType, PathParams, ResponseComposition, ResponseResolver, RestContext, RestRequest } from 'msw';

/**
 * Handler for data management data
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getDataManagementData = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseResolver> => {
  const { offset } = req.params;
  if (offset !== '0') {
    return res(ctx.status(404));
  }
  return res(async () => {
    const json = await import('./rootData.js');
    return res(ctx.status(200), ctx.json(json.default));
  });
};

/**
 * Handler for data management data
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getDataManagementChildData = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseResolver> => {
  const { id } = req.params;
  return res(async () => {
    try {
      const json = await import(`./${id}.js`);
      return res(ctx.status(200), ctx.json(json.default));
    } catch {
      return res(ctx.status(404));
    }
  });
};

/**
 * Handler for data management data control-elements
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getDataManagementControlElements = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseResolver> => {
  return res(async () => {
    try {
      const json = await import(`./control-elements.js`);
      return res(ctx.status(200), ctx.json(json.default));
    } catch {
      return res(ctx.status(404));
    }
  });
};
