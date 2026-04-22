import React from 'react';
import { Navigate } from 'react-router-dom';
import { getToken } from '../../services/authService';

const ProtectedRoute = ({ children }) => {
  const token = getToken();

  if (!token) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
