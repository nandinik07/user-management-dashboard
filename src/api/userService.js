// src/api/userService.js
import axiosClient from './axiosClient';
import { API_ENDPOINTS } from '../utils/constants';

export const getUsers = () => axiosClient.get(API_ENDPOINTS.USERS);

export const createUser = (userData) =>
  axiosClient.post(API_ENDPOINTS.USERS, userData);

export const updateUser = (id, userData) =>
  axiosClient.put(`${API_ENDPOINTS.USERS}/${id}`, userData);

export const deleteUser = (id) =>
  axiosClient.delete(`${API_ENDPOINTS.USERS}/${id}`);