import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';
import data from './panel.json';

/**
 * Handler for getting a simple form.
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getFoldoutLayoutPanel = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  const panel = req.url.searchParams.get('panel') ?? '';
  const whichPanel = panel.replace(/-([a-z])/gi, (_$0, $1) => $1.toUpperCase());
  const json = data[whichPanel] ?? data;
  return res(ctx.status(200), ctx.json(json));
};
