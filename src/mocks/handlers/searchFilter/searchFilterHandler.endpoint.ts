import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, MockedResponse } from 'msw';
import { mockResponseBody } from './searchFilterHandler.const';
import { AGGREGATE_DESIGNATION_RESPONSE, AGGREGATE_STATUS_RESPONSE } from './searchFilterHandler.db';
import {
  searchFilterService,
  suggestionAutocompleteService,
  recommendedFiltersService,
  recentSuggestionsService,
} from './searchFilterHandler.domain';

/**
 * Handler for search filters - gets the results, filters them, sorts them and limits them
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const postSearchFilter = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const skip = Number(_req.url.searchParams.get('offset')) || 0;
  const take = Number(_req.url.searchParams.get('limit'));
  const { filters, sort } = await _req.json();

  const [items, totalCount] = searchFilterService(filters, sort, skip, take);

  const toReturn = ctx.json({ ...mockResponseBody, items, totalResults: totalCount });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the search bar autocomplete suggestion functionality - autocomplete popup
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getSuggestionAutocomplete = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const query = _req.url.searchParams.get('q') || '';
  const skip = Number(_req.url.searchParams.get('offset')) || 0;
  const take = Number(_req.url.searchParams.get('limit')) || 20;

  const items = suggestionAutocompleteService(query, skip, take);

  const toReturn = ctx.json({ items, totalResults: items.length });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the recent search functionality - autocomplete popup
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getRecentSearches = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const query = _req.url.searchParams.get('q') || '';
  const skip = Number(_req.url.searchParams.get('offset')) || 0;
  const take = Number(_req.url.searchParams.get('limit')) || 20;

  const items = recentSuggestionsService(query, skip, take);

  const toReturn = ctx.json({ items, totalResults: items.length });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the recommended filters data located below the search input field
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getRecommendedFilters = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { filters } = await _req.json();

  const filteredFilters = recommendedFiltersService(filters);

  const toReturn = ctx.json({ filters: filteredFilters });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for search filters - gets the results, filters them, sorts them and limits them
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const postFilterAggregates = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { selectedFilter } = await _req.json();

  let data = AGGREGATE_STATUS_RESPONSE;

  if (selectedFilter === 'designation') {
    data = AGGREGATE_DESIGNATION_RESPONSE;
  }

  const toReturn = ctx.json(data);
  return res(ctx.status(200), toReturn);
};
