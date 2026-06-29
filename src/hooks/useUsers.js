// src/hooks/useUsers.js
import { useState, useEffect, useCallback } from 'react';
import * as userService from '../api/userService';
import { mapUserFromApi, mapUserToApi } from '../utils/userMapper';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await userService.getUsers();
      const mapped = response.data.map(mapUserFromApi);
      setUsers(mapped);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }, []);

  const addUser = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const payload = mapUserToApi(userData);
      const response = await userService.createUser(payload);
      const newUser = mapUserFromApi(response.data);
      setUsers((prev) => [newUser, ...prev]);
      return newUser;
    } catch (err) {
      setError(err.message || 'Failed to add user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const editUser = useCallback(async (id, userData) => {
    setLoading(true);
    setError(null);
    try {
      const payload = mapUserToApi(userData);
      const response = await userService.updateUser(id, payload);
      const updated = mapUserFromApi(response.data);
      setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
      return updated;
    } catch (err) {
      setError(err.message || 'Failed to update user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeUser = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, fetchUsers, addUser, editUser, removeUser };
};