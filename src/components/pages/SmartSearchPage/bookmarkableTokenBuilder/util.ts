import { BookmarkableTokenBuilder } from 'oj-sp/smart-search-resources/strategies/BookmarkableTokenBuilder';

/**
 * Adds a designation filter to a token builder and returns the decoded representation of the resulting token.
 *
 * @param {BookmarkableTokenBuilder} builder - The token builder to which the filter will be added.
 * @returns {string} The decoded representation of the resulting token after adding the filter.
 *                   Note: The token is decoded from base64, as {@link builder.toString} returns a base64-encoded string.
 */
export const addDesignationFilter = (builder: BookmarkableTokenBuilder): string => {
  builder.filterByName('designation').selectSingle('President').add();
  return window.atob(builder.toString());
};

/**
 * Removes the designation filter from a token builder and returns the decoded representation of the resulting token.
 *
 * @param {BookmarkableTokenBuilder} builder - The token builder from which the filter will be removed.
 * @returns {string} The decoded representation of the resulting token after removing the filter.
 *                   Note: The token is decoded from base64, as {@link builder.toString} returns a base64-encoded string.
 */
export const removeDesignationFilter = (builder: BookmarkableTokenBuilder): string => {
  builder.filterByName('designation').remove();
  return window.atob(builder.toString());
};

/**
 * Adds a salary filter to a token builder and returns the decoded representation of the resulting token.
 *
 * @param {BookmarkableTokenBuilder} builder - The token builder to which the filter will be added.
 * @returns {string} The decoded representation of the resulting token after adding the filter.
 *                   Note: The token is decoded from base64, as {@link builder.toString} returns a base64-encoded string.
 */
export const addSalaryFilter = (builder: BookmarkableTokenBuilder): string => {
  builder.filterByName('salary').numericRange(87087, 100100).add();
  return window.atob(builder.toString());
};

/**
 * Removes the salary filter from a token builder and returns the decoded representation of the resulting token.
 *
 * @param {BookmarkableTokenBuilder} builder - The token builder from which the filter will be removed.
 * @returns {string} The decoded representation of the resulting token after removing the filter.
 *                   Note: The token is decoded from base64, as {@link builder.toString} returns a base64-encoded string.
 */
export const removeSalaryFilter = (builder: BookmarkableTokenBuilder): string => {
  builder.filterByName('salary').remove();
  return window.atob(builder.toString());
};
