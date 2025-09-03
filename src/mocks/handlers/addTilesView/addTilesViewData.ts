import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

const gbuTileLongDescription = 'Some more description about the card here. It will hold longer description that you can ever expect.';
const gbuTileSize = [
  {
    label: '',
    size: '1 x 1',
  },
];

const tilesData = [
  {
    id: 'add-tile-00',
    image: '/assets/images/add-tiles-view/AddCardTileImage.png',
    state: 'New',
    stateStyle: 'info',
    selectedState: false,
    favoriteState: false,
    favoriteVisible: true,
    loaded: true,
    label: 'Card Title',
    shortDescription: 'Description Title Here',
    longDescription: gbuTileLongDescription,
    tileSize: gbuTileSize,
  },
  {
    id: 'add-tile-01',
    image: '/assets/images/add-tiles-view/AddCardTileImage.png',
    state: '',
    selectedState: false,
    favoriteState: false,
    favoriteVisible: true,
    loaded: true,
    label: 'Card Title',
    shortDescription: 'Description Title Here',
    longDescription: gbuTileLongDescription,
    tileSize: gbuTileSize,
  },
  {
    id: 'add-tile-02',
    image: '/assets/images/add-tiles-view/AddCardTileImage.png',
    state: 'New',
    stateStyle: 'info',
    selectedState: false,
    favoriteState: false,
    favoriteVisible: true,
    loaded: true,
    label: 'Card Title',
    shortDescription: 'Description Title Here',
    longDescription: gbuTileLongDescription,
    tileSize: gbuTileSize,
  },
];

/**
 * Handler for Add Tiles View Data
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getTilesData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(tilesData));
