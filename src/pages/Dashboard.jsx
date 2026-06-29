import { useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import { useSearch } from '../hooks/useSearch';
import { useSort } from '../hooks/useSort';
import { usePagination } from '../hooks/usePagination';
import { useFilter } from '../hooks/useFilter';

import Header from '../components/Header/Header';
import SearchBar from '../components/SearchBar/SearchBar';
import FilterPopup from '../components/FilterPopup/FilterPopup';
import UserTable from '../components/UserTable/UserTable';
import Pagination from '../components/Pagination/Pagination';
import UserForm from '../components/UserForm/UserForm';
import ConfirmDelete from '../components/ConfirmDelete/ConfirmDelete';
import Toast from '../components/common/Toast/Toast';

const Dashboard = () => {
  const { users, loading, error, addUser, editUser, removeUser, fetchUsers } = useUsers();
  const { searchTerm, setSearchTerm, filteredUsers } = useSearch(users);
  const { filter, applyFilter, resetFilter, filtered: filteredAndFiltered } = useFilter(filteredUsers);
  const { sortedItems, sortConfig, handleSort } = useSort(filteredAndFiltered, 'id', 'asc');
  const { paginatedItems, currentPage, pageSize, totalPages, goToPage, changePageSize, pageSizeOptions } =
    usePagination(sortedItems);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [toast, setToast] = useState({ message: '', type: '' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id) => {
    const user = users.find((u) => u.id === id);
    if (user) {
      setDeletingUserId(id);
      setIsDeleteOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await removeUser(deletingUserId);
      showToast('User deleted successfully');
    } catch {
      showToast('Failed to delete user', 'error');
    } finally {
      setIsDeleteOpen(false);
      setDeletingUserId(null);
    }
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingUser) {
        await editUser(editingUser.id, data);
        showToast('User updated successfully');
      } else {
        await addUser(data);
        showToast('User added successfully');
      }
    } catch {
      showToast(`Failed to ${editingUser ? 'update' : 'add'} user`, 'error');
    } finally {
      setIsFormOpen(false);
      setEditingUser(null);
    }
  };

  return (
    <div className="dashboard">
      <Header onAddUser={handleAddUser} />
      <div className="toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} onFilterClick={() => setIsFilterOpen(true)} />
      </div>
      <UserTable
        users={paginatedItems}
        loading={loading}
        error={error}
        onEdit={handleEditUser}
        onDelete={handleDeleteClick}
        onSort={handleSort}
        sortConfig={sortConfig}
        onRetry={fetchUsers}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={goToPage}
        onPageSizeChange={changePageSize}
        pageSizeOptions={pageSizeOptions}
      />
      <FilterPopup
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={applyFilter}
        onReset={resetFilter}
        initialFilters={filter}
      />
      <UserForm
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingUser(null); }}
        onSubmit={handleFormSubmit}
        initialData={editingUser}
      />
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        userName={users.find((u) => u.id === deletingUserId)?.firstName || ''}
      />
      {toast.message && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default Dashboard;