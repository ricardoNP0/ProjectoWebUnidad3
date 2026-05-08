import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/auth.js';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, rol } = useAuth() || {};
  
  if (!isAuthenticated || rol !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
