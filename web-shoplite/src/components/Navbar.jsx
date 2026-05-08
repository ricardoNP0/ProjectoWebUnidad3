import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FaMoon, FaSearch, FaShoppingBag, FaShoppingCart, FaSun, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../context/auth.js';
import './Navbar.css';

const Navbar = () => {
  const {
    isAuthenticated,
    logout,
    rol,
    user,
    theme,
    toggleTheme,
    setShowLoginModal,
    setShowRegisterModal,
    cartCount,
    setIsCartOpen
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleLogout = () => {
    if (logout) logout();
    window.location.href = '/';
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const cleanQuery = query.trim();
    navigate(cleanQuery ? `/?q=${encodeURIComponent(cleanQuery)}` : '/');
  };

  const displayName = user?.nombre || user?.Nombre || (rol === 'Admin' ? 'Administrador' : 'Usuario');

  return (
    <nav className="navbar shop-navbar navbar-expand-lg navbar-dark sticky-top">
      <div className="container-fluid px-3 px-lg-5">
        <Link className="navbar-brand shop-brand" to="/">
          <span className="shop-brand-mark"><FaShoppingBag /></span>
          <span>ShopLite</span>
        </Link>

        {rol !== 'Admin' && (
          <form className="shop-search d-none d-md-flex flex-grow-1 mx-4" onSubmit={handleSearch}>
            <div className="input-group">
              <input
                type="search"
                className="form-control"
                placeholder="Buscar productos, categorías o accesorios"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Buscar productos"
              />
              <button className="btn btn-light px-4" type="submit">
                <FaSearch className="text-dark" />
              </button>
            </div>
          </form>
        )}

        <div className="d-flex align-items-center ms-auto">
          {rol === 'Admin' ? (
            <Link to="/admin" className="btn btn-outline-light fw-bold me-3">
              Panel de Control
            </Link>
          ) : (
            isAuthenticated && (
              <Link to="/mis-pedidos" className="shop-nav-link me-3">
                Mis Pedidos
              </Link>
            )
          )}

          <div className="nav-item dropdown me-3">
            <a className="nav-link dropdown-toggle text-white d-flex align-items-center gap-2 px-2" href="#" id="navbarUserMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <FaUserCircle className="fs-4" />
              <span className="d-none d-lg-flex flex-column lh-1">
                <span className="fs-7 text-light">Hola, {isAuthenticated ? displayName : 'Identifícate'}</span>
                <span className="fw-bold fs-6">Cuenta y Ajustes</span>
              </span>
            </a>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="navbarUserMenu">
              {isAuthenticated ? (
                <>
                  <li>
                    <button className="dropdown-item d-flex align-items-center gap-2" onClick={toggleTheme}>
                      {theme === 'dark' ? <FaSun /> : <FaMoon />}
                      {theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                    </button>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}>Cerrar sesión</button></li>
                </>
              ) : (
                <>
                  <li><button className="dropdown-item fw-bold" onClick={() => setShowLoginModal(true)}>Iniciar sesión</button></li>
                  <li><button className="dropdown-item" onClick={() => setShowRegisterModal(true)}>¿Eres nuevo? Regístrate</button></li>
                </>
              )}
            </ul>
          </div>

          {rol !== 'Admin' && (
            <button onClick={() => setIsCartOpen(true)} className="nav-link btn btn-link text-white d-flex align-items-center position-relative me-2 text-decoration-none">
              <FaShoppingCart className="fs-3" />
              <span key={cartCount} className={`position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger ${cartCount > 0 ? 'pulse-anim' : ''}`}>
                {cartCount}
                <span className="visually-hidden">productos en carrito</span>
              </span>
            </button>
          )}
        </div>
      </div>
      {rol !== 'Admin' && location.pathname === '/' && (
        <form className="shop-search-mobile d-md-none px-3 pb-3" onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="search"
              className="form-control"
              placeholder="Buscar en ShopLite"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Buscar productos"
            />
            <button className="btn btn-light px-3" type="submit">
              <FaSearch className="text-dark" />
            </button>
          </div>
        </form>
      )}
    </nav>
  );
};

export default Navbar;
