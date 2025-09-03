import type { DefaultBodyType, PathParams, ResponseComposition, RestContext, RestRequest } from 'msw';
import DATA_DS from './extensibility_ds.json';
import type { ResponseFunction } from 'msw';

/**
 * Handler for getting a document from the metadata service.
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getExtensibilityDataSourceByLocale = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  const locale = _req.url.searchParams.get('locale') ?? 'en-US';
  const dataSource = DATA_DS[locale] ?? DATA_DS['en-US'];
  return res(ctx.status(200), ctx.json(dataSource));
};
