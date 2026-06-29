const TableHeader = ({ onSort, sortConfig }) => {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'department', label: 'Department' },
  ];

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕';
    return sortConfig.order === 'asc' ? '↑' : '↓';
  };

  return (
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col.key} onClick={() => onSort(col.key)} style={{ cursor: 'pointer' }}>
            {col.label} <span>{getSortIcon(col.key)}</span>
          </th>
        ))}
        <th>Actions</th>
      </tr>
    </thead>
  );
};

export default TableHeader;