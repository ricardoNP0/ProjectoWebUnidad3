import { Link } from 'react-router-dom';
import { FaCreditCard, FaEnvelope, FaMapMarkerAlt, FaShieldAlt, FaShoppingBag, FaTruck } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="shop-footer mt-auto">
      <div className="container px-4">
        <div className="shop-footer-benefits">
          <div><FaTruck /><span>Entrega coordinada</span></div>
          <div><FaShieldAlt /><span>Compra protegida</span></div>
          <div><FaCreditCard /><span>Pagos al recibir</span></div>
        </div>

        <div className="row g-4 py-4">
          <div className="col-lg-5 col-md-6">
            <Link className="shop-footer-brand" to="/">
              <span><FaShoppingBag /></span>
              ShopLite
            </Link>
            <p className="shop-footer-copy">
              Tienda en línea para tecnología, gaming, libros y accesorios. Catálogo conectado a API, carrito funcional y pedidos listos para revisión.
            </p>
          </div>
          <div className="col-lg-3 col-md-3">
            <h6>Enlaces rápidos</h6>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/mis-pedidos">Mis pedidos</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-3">
            <h6>Contacto</h6>
            <ul>
              <li><FaMapMarkerAlt /> Av. Principal 123, Ciudad</li>
              <li><FaEnvelope /> soporte@shoplite.com</li>
              <li>+591 70000000</li>
            </ul>
          </div>
        </div>
        <div className="shop-footer-bottom">
          <span>&copy; {new Date().getFullYear()} ShopLite. Todos los derechos reservados.</span>
          <span>Proyecto académico Unidad 3</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
