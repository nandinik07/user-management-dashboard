// src/utils/validators.js
export const validateUser = (user) => {
  const errors = {};
  if (!user.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }
  if (!user.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!user.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(user.email.trim())) {
    errors.email = 'Invalid email address';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};