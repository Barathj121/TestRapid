import type { DefaultBodyType, PathParams, ResponseComposition, RestRequest, RestContext, MockedResponse } from 'msw';
import {
  AGGREGATE_AGE_RESPONSE,
  AGGREGATE_DESIGNATION_RESPONSE,
  AGGREGATE_GENDER_RESPONSE,
  AGGREGATE_NO_MATCH_RESPONSE,
  AGGREGATE_STATUS_RESPONSE,
} from './searchFilterHandler.db';
import {
  suggestionAutocompleteService,
  recommendedFiltersService,
  recentSuggestionsService,
  persistRecentSearch,
  sampleFilterMetaService,
  searchFilterService,
  intelligentSearchService,
} from './searchFilterHandler.domain';
import { filterResults } from './filterResults';
const DEFAULT_OFFSET = 25;
const DEFAULT_LIMIT = 25;
import resultsData from './newResultData.json';

/**
 * Handler for search filters - gets the results, filters them, sorts them and limits them
 *
 * @param request The request from the client.
 * @param response The response to send back to the client.
 * @param context The MSW context object.
 * @returns ReturnType<ResponseFunction> The JSON response for the service endpoint.
 */
export const searchFilter = async (
  request: RestRequest<PathParams>,
  response: ResponseComposition<DefaultBodyType>,
  context: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const offset = parseInt(request.url.searchParams.get('offset') ?? DEFAULT_OFFSET.toString(), 10);
  const limit = parseInt(request.url.searchParams.get('limit') ?? DEFAULT_LIMIT.toString(), 10);
  const { filters, sort } = await request.json();

  const filteredResults = filterResults(filters, offset, limit, sort);

  return response(context.status(200), context.json({ ...filteredResults, offset, limit }));
};

/**
 * Handler for the search bar autocomplete suggestion functionality - autocomplete popup
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const suggestionAutocomplete = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { searchTerms } = await _req.json();

  const skip = Number(_req.url.searchParams.get('offset')) || 0;
  const take = Number(_req.url.searchParams.get('limit')) || DEFAULT_LIMIT;

  const items = suggestionAutocompleteService(searchTerms ?? '', skip, take);

  const toReturn = ctx.json({ items, count: items.length, totalResults: items.length });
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
export const recentSearches = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const query = _req.url.searchParams.get('q') || '';
  const skip = Number(_req.url.searchParams.get('offset')) || 0;
  const take = Number(_req.url.searchParams.get('limit')) || DEFAULT_LIMIT;

  const items = recentSuggestionsService(query, skip, take);

  const toReturn = ctx.json({ items, count: items.length, totalResults: items.length });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the recent search persist functionallity
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const persistRecentSearches = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { smartSearchData } = await _req.json();

  persistRecentSearch(smartSearchData);

  return res(ctx.status(200));
};

/**
 * Handler for the recommended filters data located below the search input field
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const recommendedFilters = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { filters } = await _req.json();

  const items = recommendedFiltersService(filters);

  const toReturn = ctx.json({ items, totalResults: items.length });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for search filters - gets the results, filters them, sorts them and limits them
 * Currently only supports two aggregates the status and designation
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const filterAggregates = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { filters, selectedFilter } = await _req.json();
  let data;

  switch (selectedFilter) {
    case 'statusLOV':
      data = AGGREGATE_STATUS_RESPONSE;
      break;
    case 'designationLOV':
      data = AGGREGATE_DESIGNATION_RESPONSE;
      break;
    case 'ageLOV':
      data = AGGREGATE_AGE_RESPONSE;
      break;
    case 'gender':
      data = AGGREGATE_GENDER_RESPONSE;
      break;
    default:
      data = AGGREGATE_NO_MATCH_RESPONSE;
  }
  if (filters.length > 0) {
    data.items.forEach((filter, index) => {
      let filtersToApply = [...filters];
      filtersToApply = filtersToApply.filter((item) => item.filter !== selectedFilter);
      filtersToApply.push(filter);
      data.items[index].count = searchFilterService(filtersToApply)[1];
    });
  }
  const toReturn = ctx.json(data);
  return res(ctx.status(200), toReturn);
};

/**
 * Handles requests for dependent filter data, filtering based on a selected filter and existing filter values.
 *
 * This function simulates an API endpoint that provides a list of values for dependent filters.
 * It currently supports filtering by 'gender' based on the 'firstName' of the source data.
 * If no filters are applied for 'gender', it returns default 'Male' and 'Female' options.
 *
 * @param {RestRequest<PathParams>} _req - The request object from MSW, containing details like the request body.
 * @param {ResponseComposition<DefaultBodyType>} res - The response composition utility from MSW for building the response.
 * @param {RestContext} ctx - The context utility from MSW for setting response properties like status and JSON body.
 * @returns {Promise<MockedResponse<DefaultBodyType>>} A promise that resolves to a mocked API response.
 * @example
 * // Example request body:
 * // {
 * //   "selectedFilter": "gender",
 * //   "filters": [{"field": "firstName", "value": "karla"}]
 * // }
 * // Example response for 'gender' with filter:
 * // {
 * //   "items": [{"value": "Female", "label": "Female"}]
 * // }
 */
export const dependentFilters = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const request = await _req.json();
  const { selectedFilter, filters } = request;
  let data;

  if (selectedFilter === 'gender') {
    if (filters.length > 0) {
      const genders = new Set<string>();

      const filteredResults = resultsData.items.filter((item) => item._source.firstName.toLowerCase().includes(filters[0].value.toLowerCase()));

      filteredResults.forEach((item) => {
        genders.add(item._source.gender);
      });

      const toReturn = ctx.json({ items: Array.from(genders).map((res) => ({ value: res, label: res })) });
      return res(ctx.status(200), toReturn);
    }

    data = {
      items: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
      ],
    };
    const toReturn = ctx.json(data);
    return res(ctx.status(200), toReturn);
  }

  data = {
    items: [
      { value: 'Male', label: 'Male' },
      { value: 'Female', label: 'Female' },
    ],
  };
  const toReturn = ctx.json(data);
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the single select filters data
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getSampleFilterMeta = async (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { filters } = await _req.json();

  const items = sampleFilterMetaService(filters);

  const toReturn = ctx.json({ items, totalResults: 1 });
  return res(ctx.status(200), toReturn);
};

/**
 * Handler for the intelligent search mock service
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const intelligentSearch = async (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): Promise<MockedResponse<DefaultBodyType>> => {
  const { question, suggestionsFilters, appliedFilters } = await req.json();

  const filters = intelligentSearchService(question, suggestionsFilters, appliedFilters);

  const toReturn = ctx.json({ filters });
  return res(ctx.status(200), toReturn);
};
