import { describe, it, expect } from 'vitest';
import { validateUser } from '../utils/validators';

describe('Validators Utility', () => {
  describe('validateUser', () => {
    it('should return valid true for a properly formatted user', () => {
      const validUser = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com'
      };
      const result = validateUser(validUser);
      expect(result.valid).toBe(true);
      expect(Object.keys(result.errors).length).toBe(0);
    });

    it('should return errors for missing first and last names', () => {
      const invalidUser = { email: 'john@example.com' };
      const result = validateUser(invalidUser);
      expect(result.valid).toBe(false);
      expect(result.errors.firstName).toBeDefined();
      expect(result.errors.lastName).toBeDefined();
    });

    it('should return an error for an invalid email format', () => {
      const invalidUser = {
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@invalid'
      };
      const result = validateUser(invalidUser);
      expect(result.valid).toBe(false);
      expect(result.errors.email).toBe('Invalid email address');
    });
  });
});