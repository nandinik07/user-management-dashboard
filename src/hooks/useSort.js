// src/hooks/useSort.js
import { useState, useMemo } from 'react';

export const useSort = (items, defaultKey = 'id', defaultOrder = 'asc') => {
  const [sortConfig, setSortConfig] = useState({
    key: defaultKey,
    order: defaultOrder,
  });

  const sortedItems = useMemo(() => {
    const { key, order } = sortConfig;
    const sorted = [...items];
    sorted.sort((a, b) => {
      const aVal = a[key]?.toString().toLowerCase() || '';
      const bVal = b[key]?.toString().toLowerCase() || '';
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [items, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  return { sortedItems, sortConfig, handleSort };
};