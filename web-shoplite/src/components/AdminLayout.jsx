import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FaBox, FaTags, FaClipboardList, FaTachometerAlt } from 'react-icons/fa';

const AdminLayout = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="container-fluid p-0">
      <div className="row g-0 h-100">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-dark text-white p-3 shadow-sm min-vh-100">
          <h5 className="fw-bold mb-4 text-center mt-2 border-bottom border-secondary pb-3">Administración</h5>
          <div className="list-group list-group-flush bg-transparent">
            <Link to="/admin" className={`list-group-item list-group-item-action bg-transparent text-white border-0 rounded mb-1 ${path === '/admin' ? 'bg-primary fw-bold' : ''}`}>
              <FaTachometerAlt className="me-2" /> Resumen
            </Link>
            <Link to="/admin/productos" className={`list-group-item list-group-item-action bg-transparent text-white border-0 rounded mb-1 ${path.includes('/productos') ? 'bg-primary fw-bold' : ''}`}>
              <FaBox className="me-2" /> Productos
            </Link>
            <Link to="/admin/categorias" className={`list-group-item list-group-item-action bg-transparent text-white border-0 rounded mb-1 ${path.includes('/categorias') ? 'bg-primary fw-bold' : ''}`}>
              <FaTags className="me-2" /> Categorías
            </Link>
            <Link to="/admin/pedidos" className={`list-group-item list-group-item-action bg-transparent text-white border-0 rounded mb-1 ${path.includes('/pedidos') ? 'bg-primary fw-bold' : ''}`}>
              <FaClipboardList className="me-2" /> Pedidos
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 bg-light p-4 p-md-5">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
