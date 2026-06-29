import { describe, it, expect } from 'vitest';
import { sortItems } from '../utils/sorting';

describe('Sorting Utility', () => {
  const data = [
    { id: 2, name: 'Zebra', department: 'Engineering' },
    { id: 1, name: 'Apple', department: 'Marketing' },
    { id: 3, name: 'Mango', department: 'Engineering' }
  ];

  describe('sortItems', () => {
    it('should sort items in ascending order by default', () => {
      const sorted = sortItems(data, 'name');
      expect(sorted[0].name).toBe('Apple');
      expect(sorted[1].name).toBe('Mango');
      expect(sorted[2].name).toBe('Zebra');
    });

    it('should sort items in descending order when specified', () => {
      const sorted = sortItems(data, 'id', 'desc');
      expect(sorted[0].id).toBe(3);
      expect(sorted[1].id).toBe(2);
      expect(sorted[2].id).toBe(1);
    });

    it('should return empty array if input items are invalid', () => {
      expect(sortItems(null, 'name')).toEqual([]);
    });
  });
});