import { useState } from 'react';
import UserRow from './UserRow';
import TableHeader from './TableHeader';
import EmptyState from '../common/EmptyState/EmptyState';
import Loader from '../common/Loader/Loader';
import ErrorMessage from '../common/ErrorMessage/ErrorMessage';
import './UserTable.css';

const UserTable = ({
  users,
  loading,
  error,
  onEdit,
  onDelete,
  onSort,
  sortConfig,
  onRetry,
}) => {
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;
  if (users.length === 0) return <EmptyState />;

  return (
    <div className="user-table-wrapper">
      <table className="user-table">
        <TableHeader onSort={onSort} sortConfig={sortConfig} />
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onEdit={() => onEdit(user)}
              onDelete={() => onDelete(user.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;