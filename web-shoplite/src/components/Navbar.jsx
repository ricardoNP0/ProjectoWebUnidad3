import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const auth = useAuth()

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" to="/">
          ShopLite
        </Link>
        <nav className="nav-links">
          <NavLink to="/">Inicio</NavLink>
          {auth?.isAuthenticated && <NavLink to="/carrito">Carrito</NavLink>}
          {auth?.isAuthenticated && <NavLink to="/mis-pedidos">Mis pedidos</NavLink>}
          {auth?.rol === 'Admin' && <NavLink to="/admin">Admin</NavLink>}
          {!auth?.isAuthenticated && <NavLink to="/login">Login</NavLink>}
          {!auth?.isAuthenticated && <NavLink to="/registro">Registro</NavLink>}
          {auth?.isAuthenticated && (
            <button className="logout" type="button" onClick={auth.logout}>
              Cerrar sesion
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

