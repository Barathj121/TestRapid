import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

const dashboardTiles = [
  {
    id: 'Test-Tile-1',
    title: 'Chart Tile',
    currentSize: 'default',
    displaySide: 'front',
    defaultSize: '2x2',
    loadingShadow: 'default',
    draggable: true,
    flippable: true,
    loaded: true,
    visible: true,
    actions: [
      {
        id: 'Test-Tile-1_actions_flip',
        title: 'Flip',
        icon: 'oj-ux-ico-reverse-direction',
        type: 'flip',
        disabled: false,
        params: {},
      },
    ],
    frontContent: 'TileChart',
    backContent: 'This is the back of the Chart Tile.',
    params: {},
  },
  {
    id: 'Test-Tile-2',
    title: 'Form Tile',
    currentSize: 'default',
    displaySide: 'front',
    defaultSize: '2x2',
    alternateSize: '3x2',
    loadingShadow: 'card',
    draggable: true,
    flippable: true,
    loaded: true,
    visible: true,
    actions: [
      {
        id: 'Test-Tile-2_actions_resize',
        title: 'Resize',
        icon: 'oj-ux-ico-resize',
        type: 'resize',
        disabled: false,
        params: {},
      },
    ],
    frontContent: 'TileForm',
    backContent: 'This is the back of the Form Tile.',
    params: {},
  },
  {
    id: 'Test-Tile-3',
    title: 'Calendar Tile',
    currentSize: 'default',
    displaySide: 'front',
    defaultSize: '3x2',
    alternateSize: '2x2',
    loadingShadow: 'text',
    draggable: true,
    flippable: true,
    loaded: true,
    visible: true,
    actions: [
      {
        id: 'Test-Tile-3_actions_remove',
        title: 'Remove',
        icon: 'oj-ux-ico-close-circle',
        type: 'remove',
        disabled: false,
        params: {},
      },
      {
        id: 'Test-Tile-3_actions_flip',
        title: 'Flip',
        icon: 'oj-ux-ico-reverse-direction',
        type: 'flip',
        disabled: false,
        params: {},
      },
      {
        id: 'Test-Tile-3_actions_resize',
        title: 'Resize',
        icon: 'oj-ux-ico-resize',
        type: 'resize',
        disabled: false,
        params: {},
      },
      {
        id: 'Test-Tile-3_actions_reload',
        title: 'Reload',
        icon: 'oj-ux-ico-refresh',
        type: 'reload',
        disabled: false,
        params: {},
      },
    ],
    frontContent: 'TileCalendar',
    backContent: 'This is the back of the Calendar Tile.',
    params: {},
  },
];

/**
 * Handler for Dashboard Tiles
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getDashboardTiles = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(dashboardTiles));
