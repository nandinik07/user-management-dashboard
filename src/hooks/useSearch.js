// src/hooks/useSearch.js
import { useState, useMemo, useCallback } from 'react';
import { debounce } from '../utils/helpers';

export const useSearch = (users) => {
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSetSearch = useCallback(
    debounce((term) => setSearchTerm(term), 300),
    []
  );

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const lower = searchTerm.toLowerCase();
    return users.filter(
      (u) =>
        u.firstName.toLowerCase().includes(lower) ||
        u.lastName.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower)
    );
  }, [users, searchTerm]);

  return { searchTerm, setSearchTerm: debouncedSetSearch, filteredUsers };
};