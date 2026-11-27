import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute() {
  const token = localStorage.getItem('ems_token');
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
