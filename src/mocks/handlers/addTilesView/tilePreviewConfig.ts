import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

const tilePreviewConfig = [
  {
    id: 'add-tile-00',
    title: 'Chart Tile',
    currentSize: 'default',
    displaySide: 'front',
    defaultSize: '2x2',
    alternateSize: '3x2',
    loadingShadow: 'default',
    draggable: true,
    flippable: true,
    loaded: true,
    visible: true,
    actions: [
      {
        id: 'add-tile-00_actions_flip',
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
    id: 'add-tile-01',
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
        id: 'add-tile-01_actions_resize',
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
    id: 'add-tile-02',
    title: 'Calendar Tile',
    currentSize: 'default',
    displaySide: 'front',
    defaultSize: '2x2',
    alternateSize: '3x2',
    loadingShadow: 'text',
    draggable: true,
    flippable: true,
    loaded: true,
    visible: true,
    actions: [
      {
        id: 'add-tile-02_actions_remove',
        title: 'Remove',
        icon: 'oj-ux-ico-close-circle',
        type: 'remove',
        disabled: false,
        params: {},
      },
      {
        id: 'add-tile-02_actions_flip',
        title: 'Flip',
        icon: 'oj-ux-ico-reverse-direction',
        type: 'flip',
        disabled: false,
        params: {},
      },
      {
        id: 'add-tile-02_actions_resize',
        title: 'Resize',
        icon: 'oj-ux-ico-resize',
        type: 'resize',
        disabled: false,
        params: {},
      },
      {
        id: 'add-tile-02_actions_reload',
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
 * Handler for Tile Preview Config
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getTilePreviewConfig = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(tilePreviewConfig));
