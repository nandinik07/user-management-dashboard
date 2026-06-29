import { useState, useMemo } from 'react';

export const useFilter = (items) => {
  const [filter, setFilter] = useState({});

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchDepartment = filter.department ? item.department === filter.department : true;
      const matchEmail = filter.email ? item.email.toLowerCase().includes(filter.email.toLowerCase()) : true;
      const matchFirstName = filter.firstName ? item.firstName.toLowerCase().includes(filter.firstName.toLowerCase()) : true;
      const matchLastName = filter.lastName ? item.lastName.toLowerCase().includes(filter.lastName.toLowerCase()) : true;
      return matchDepartment && matchEmail && matchFirstName && matchLastName;
    });
  }, [items, filter]);

  const applyFilter = (newFilter) => {
    setFilter(newFilter);
  };

  const resetFilter = () => {
    setFilter({});
  };

  return { filter, filtered, applyFilter, resetFilter };
};