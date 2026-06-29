/**
 * Calculates the total number of pages based on the total number of items and the page size.
 * * @param {number} totalItems - The total number of items in the dataset.
 * @param {number} pageSize - The number of items per page.
 * @returns {number} The total number of pages.
 */
export const calculateTotalPages = (totalItems, pageSize) => {
  if (totalItems <= 0 || pageSize <= 0) return 0;
  return Math.ceil(totalItems / pageSize);
};

/**
 * Returns a subset of items for the current page.
 * * @param {Array} items - The full array of items.
 * @param {number} currentPage - The current active page (1-indexed).
 * @param {number} pageSize - The number of items per page.
 * @returns {Array} The paginated subset of items.
 */
export const paginateItems = (items, currentPage, pageSize) => {
  if (!Array.isArray(items) || items.length === 0) return [];
  
  // Ensure currentPage is at least 1
  const validPage = Math.max(1, currentPage);
  const startIndex = (validPage - 1) * pageSize;
  
  return items.slice(startIndex, startIndex + pageSize);
};