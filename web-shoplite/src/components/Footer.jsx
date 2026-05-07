import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container px-4">
        <div className="row">
          <div className="col-md-6 mb-3 mb-md-0">
            <h5 className="fw-bold mb-3">ShopLite</h5>
            <p className="text-muted small">
              Tu tienda en línea de confianza con la mejor selección de productos. Calidad y servicio excepcional para todos nuestros clientes.
            </p>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h6 className="fw-bold mb-3">Enlaces Rápidos</h6>
            <ul className="list-unstyled small">
              <li><Link to="/" className="text-muted text-decoration-none">Inicio</Link></li>
              <li><Link to="/mis-pedidos" className="text-muted text-decoration-none">Mis Pedidos</Link></li>
              <li><Link to="/carrito" className="text-muted text-decoration-none">Carrito</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Contacto</h6>
            <ul className="list-unstyled small text-muted">
              <li>📍 Av. Principal 123, Ciudad</li>
              <li>📧 soporte@shoplite.com</li>
              <li>📞 +1 234 567 8900</li>
            </ul>
          </div>
        </div>
        <hr className="border-secondary" />
        <div className="text-center small text-muted">
          &copy; {new Date().getFullYear()} ShopLite. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
