import { getToken } from './authService';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Helper to get headers with token
const getHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

// Helper for error handling
const handleResponse = async (response) => {
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    return;
  }
  
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

export const getStudents = async () => {
  const response = await fetch(`${BASE_URL}/students`, {
    headers: getHeaders()
  });
  const result = await handleResponse(response);
  return result?.data || []; 
};

export const getStudentById = async (id) => {
  const response = await fetch(`${BASE_URL}/students/${id}`, {
    headers: getHeaders()
  });
  return await handleResponse(response);
};

export const createStudent = async (studentData) => {
  const response = await fetch(`${BASE_URL}/students`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(studentData),
  });
  return await handleResponse(response);
};

export const updateStudent = async (id, studentData) => {
  const response = await fetch(`${BASE_URL}/students/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(studentData),
  });
  return await handleResponse(response);
};

export const deleteStudent = async (id) => {
  const response = await fetch(`${BASE_URL}/students/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return await handleResponse(response);
};
