import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import authService from '../services/authService';

function ProtectedRoute({ adminOnly = false }) {
  const token = localStorage.getItem('ems_token');
  const user = authService.getUser();

  if (!token) return <Navigate to="/login" replace />;
  if (adminOnly && (user?.role !== 'admin' || process.env.REACT_APP_DEMO_MODE === 'true')) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
