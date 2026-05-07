import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext.jsx';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logout, rol, setShowLoginModal, setShowRegisterModal, cartCount, setIsCartOpen } = useAuth();
  const navigate = useNavigate();
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (cartCount > 0) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const handleLogout = () => {
    if(logout) logout();
    window.location.href = '/';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid px-3 px-md-5">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="https://placehold.co/150x40/212529/FFFFFF?text=ShopLite+Logo" alt="ShopLite Logo" className="img-fluid" />
        </Link>

        {/* Buscador Central */}
        {rol !== 'Admin' && (
          <div className="d-none d-md-flex flex-grow-1 mx-4">
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Buscar en ShopLite..." />
              <button className="btn btn-light px-4" type="button">
                <FaSearch className="text-dark" />
              </button>
            </div>
          </div>
        )}

        <div className="d-flex align-items-center ms-auto">
          {rol === 'Admin' ? (
            <Link to="/admin" className="btn btn-outline-light fw-bold me-3">
              Panel de Control
            </Link>
          ) : (
            <>
              {isAuthenticated && (
                <Link to="/mis-pedidos" className="nav-link text-white fw-bold me-3">
                  Mis Pedidos
                </Link>
              )}
            </>
          )}

          {/* Menú Usuario */}
          <div className="nav-item dropdown me-3">
            <a className="nav-link dropdown-toggle text-white d-flex flex-column lh-1 px-2" href="#" id="navbarUserMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span className="fs-7 text-light">Hola, {isAuthenticated ? (rol === 'Admin' ? 'Administrador' : 'Usuario') : 'Identifícate'}</span>
              <span className="fw-bold fs-6">Cuenta y Ajustes</span>
            </a>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="navbarUserMenu">
              {isAuthenticated ? (
                <>
                  <li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}>Cerrar Sesión</button></li>
                </>
              ) : (
                <>
                  <li><button className="dropdown-item fw-bold" onClick={() => setShowLoginModal(true)}>Iniciar Sesión</button></li>
                  <li><button className="dropdown-item" onClick={() => setShowRegisterModal(true)}>Eres nuevo? Regístrate</button></li>
                </>
              )}
            </ul>
          </div>

          {/* Carrito */}
          {rol !== 'Admin' && (
            <button onClick={() => setIsCartOpen(true)} className="nav-link btn btn-link text-white d-flex align-items-center position-relative me-2 text-decoration-none">
              <FaShoppingCart className="fs-3" />
              <span className={`position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger ${pulse ? 'pulse-anim' : ''}`}>
                {cartCount}
                <span className="visually-hidden">productos en carrito</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
