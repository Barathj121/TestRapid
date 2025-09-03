import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';
import { type KpiItem, KpiLayoutMode } from '@gbu/rapid-pages';
import { BadgePosition, BadgeStatus, BadgeStyle } from 'oj-sp/common/badge';

const testKpiData: KpiItem[] = [
  {
    title: 'Security Project F',
    id: '11',
    metric: '14 Tasks',
    text: '11 Members',
    meta: '11 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'New', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.neutral },
  },
  {
    title: 'Security Project Q',
    id: '22',
    metric: '20 Tasks',
    text: '6 Members',
    meta: '6 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'On Hold', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.danger },
  },
  {
    title: 'Security Project F',
    id: '33',
    metric: '10 Tasks',
    text: '9 Members',
    meta: '9 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'New', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.neutral },
  },
  {
    title: 'Security Project G',
    id: '44',
    metric: '7 Tasks',
    text: '8 Members',
    meta: '8 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'Completed', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.success },
  },
  {
    title: 'Security Project T',
    id: '55',
    metric: '27 Tasks',
    text: '14 Members',
    meta: '14 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'In Progress', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.info },
  },
  {
    title: 'Security Project J',
    id: '66',
    metric: '19 Tasks',
    text: '5 Members',
    meta: '5 Members',
    layoutMode: KpiLayoutMode.HeroPlus,
    layouts: [],
    badge: { text: 'New', style: BadgeStyle.subtle, position: BadgePosition.leading, status: BadgeStatus.neutral },
  },
];

/**
 * Handler for kpis
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getKpiData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(testKpiData));
