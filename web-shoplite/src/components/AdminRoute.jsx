import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, rol } = useContext(AuthContext) || {};
  
  if (!isAuthenticated || rol !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
