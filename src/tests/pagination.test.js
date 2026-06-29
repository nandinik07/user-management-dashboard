import { describe, it, expect } from 'vitest';
import { calculateTotalPages, paginateItems } from '../utils/pagination';

describe('Pagination Utility', () => {
  describe('calculateTotalPages', () => {
    it('should correctly calculate the total number of pages', () => {
      expect(calculateTotalPages(25, 10)).toBe(3);
      expect(calculateTotalPages(100, 25)).toBe(4);
    });

    it('should return 0 if total items or page size is 0', () => {
      expect(calculateTotalPages(0, 10)).toBe(0);
      expect(calculateTotalPages(10, 0)).toBe(0);
    });
  });

  describe('paginateItems', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    it('should return the correct subset of items for the first page', () => {
      const result = paginateItems(items, 1, 3);
      expect(result).toEqual([1, 2, 3]);
    });

    it('should return the correct subset of items for a middle page', () => {
      const result = paginateItems(items, 2, 4);
      expect(result).toEqual([5, 6, 7, 8]);
    });

    it('should handle page numbers that exceed the total pages', () => {
      const result = paginateItems(items, 5, 3);
      expect(result).toEqual([]);
    });
    
    it('should return empty array if items array is invalid', () => {
       expect(paginateItems(null, 1, 10)).toEqual([]);
    });
  });
});