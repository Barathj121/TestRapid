import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

/**
 * Dynamic import error
 */
class ImportError extends Error {}

/**
 * Handler for getting a document from the metadata service.
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export const getMetadataService = async (_req: RestRequest<PathParams>, res: ResponseComposition<DefaultBodyType>, ctx: RestContext) => {
  const documentId = _req.params.id;

  if (!documentId || documentId === 'undefined') {
    return res(ctx.status(404));
  }

  /**
   * WARNING: CAN BECOME A SECURITY ISSUE IF MSW IS USED AS A MIDDLEWARE / server
   * A file name sanitizer could be used in that case, a switch-case would be better.
   */
  let document: null | unknown = null;
  try {
    document = await import(`./documents/${documentId}${_req.params.metadata ? '_metadata' : ''}.json`);
  } catch (e) {
    throw new ImportError(`Unable to load metadata service document`);
  }

  if (!document) {
    return res(ctx.status(404));
  }

  return res(ctx.status(200), ctx.json(document));
};

/**
 * Handler for put to metadata service
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const putMetadataService = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  return res(
    ctx.status(200),
    ctx.json({
      status: 'ok',
    })
  );
};
