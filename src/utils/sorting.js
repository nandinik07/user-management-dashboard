/**
 * Sorts an array of objects based on a specific key and order.
 *
 * @param {Array} items - The array of objects to sort.
 * @param {string} key - The property key to sort by.
 * @param {string} order - The sort direction ('asc' or 'desc').
 * @returns {Array} A new sorted array.
 */
export const sortItems = (items, key, order = 'asc') => {
  if (!items || !Array.isArray(items)) return [];
  
  const sorted = [...items];
  sorted.sort((a, b) => {
    const aVal = a[key]?.toString().toLowerCase() || '';
    const bVal = b[key]?.toString().toLowerCase() || '';
    
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
  
  return sorted;
};