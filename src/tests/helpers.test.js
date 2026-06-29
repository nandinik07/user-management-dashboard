import { describe, it, expect, vi } from 'vitest';
import { debounce } from '../utils/helpers';

describe('Helpers Utility', () => {
  describe('debounce', () => {
    it('should delay function execution', () => {
      vi.useFakeTimers();
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      // Function should not be called immediately
      expect(mockFn).not.toHaveBeenCalled();

      // Fast-forward time
      vi.advanceTimersByTime(300);

      // Function should only be called once after the delay
      expect(mockFn).toHaveBeenCalledTimes(1);
      vi.useRealTimers();
    });
  });
});