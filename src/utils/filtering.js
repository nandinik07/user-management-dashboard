/**
 * Filters an array of user objects based on the provided filter criteria.
 * * @param {Array} users - The array of user objects.
 * @param {Object} filters - An object containing filter keys (department, email, firstName, lastName).
 * @returns {Array} The filtered array of users.
 */
export const filterUsers = (users, filters) => {
  if (!users || !Array.isArray(users)) return [];
  if (!filters || Object.keys(filters).length === 0) return users;

  return users.filter((user) => {
    const matchDepartment = filters.department ? user.department === filters.department : true;
    const matchEmail = filters.email ? user.email.toLowerCase().includes(filters.email.toLowerCase()) : true;
    const matchFirstName = filters.firstName ? user.firstName.toLowerCase().includes(filters.firstName.toLowerCase()) : true;
    const matchLastName = filters.lastName ? user.lastName.toLowerCase().includes(filters.lastName.toLowerCase()) : true;
    
    return matchDepartment && matchEmail && matchFirstName && matchLastName;
  });
};