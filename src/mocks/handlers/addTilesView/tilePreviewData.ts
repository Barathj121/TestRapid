import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

const tilePreviewData = {
  'add-tile-00': [
    {
      id: 0,
      series: 'Series 1',
      group: 'Group A',
      value: 6234,
    },
    {
      id: 1,
      series: 'Series 2',
      group: 'Group A',
      value: 8345,
    },
    {
      id: 2,
      series: 'Series 3',
      group: 'Group A',
      value: 2346,
    },
    {
      id: 3,
      series: 'Series 4',
      group: 'Group A',
      value: 3526,
    },
    {
      id: 4,
      series: 'Series 5',
      group: 'Group A',
      value: 8463,
    },
  ],
};

/**
 * Handler for Tile Preview Data
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getTilePreviewData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(tilePreviewData));
