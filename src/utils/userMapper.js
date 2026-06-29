// src/utils/userMapper.js
import { DEPARTMENTS } from './constants';

export const mapUserFromApi = (apiUser) => {
  const nameParts = apiUser.name?.split(' ') || ['', ''];
  return {
    id: apiUser.id,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: apiUser.email || '',
    // Assign a random department (since API doesn't provide one)
    department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
    // Keep original data for reference
    ...apiUser,
  };
};

export const mapUserToApi = (user) => ({
  name: `${user.firstName} ${user.lastName}`.trim(),
  email: user.email,
  // JSONPlaceholder expects these fields, we can add placeholder values
  username: `${user.firstName.toLowerCase()}.${user.lastName.toLowerCase()}`,
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
});