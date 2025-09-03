import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';
import data from './employee.json';
/**
 * Handler for getting a profile data.
 *
 * @param req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getEmployeeById = (
  req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  let employeeIndex = parseInt(req.url.searchParams.get('employeeIndex') ?? '1', 10);
  const MAX = data.employee.length,
    MIN = 1;
  employeeIndex = employeeIndex > MAX ? MIN : employeeIndex < MIN ? MAX : employeeIndex;
  const [filtered] = [...data.employee].filter((v) => (v as { Index: number }).Index === employeeIndex);
  return res(ctx.status(200), ctx.json(filtered));
};

/**
 * Handler for getting all profile data.
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getAllEmployee = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  return res(ctx.status(200), ctx.json([...data.employee]));
};
