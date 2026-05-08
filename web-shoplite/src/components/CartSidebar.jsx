import { useState } from 'react';
import { useAuth } from '../context/auth.js';
import { FaTrash } from 'react-icons/fa';
import CheckoutModal from './CheckoutModal.jsx';
import { getProductImage } from '../data/productImages.js';
import { formatCurrency } from '../utils/formatters.js';

const CartSidebar = () => {
  const { cartItems, removeFromCart, isCartOpen, setIsCartOpen } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const total = cartItems.reduce((sum, item) => sum + Number(item.subtotal ?? item.precioUnitario ?? item.precio ?? 0), 0);

  return (
    <>
      {isCartOpen && <div className="offcanvas-backdrop fade show" onClick={() => setIsCartOpen(false)}></div>}
      <div className={`offcanvas offcanvas-end shadow ${isCartOpen ? 'show' : ''}`} tabIndex="-1" style={{ visibility: isCartOpen ? 'visible' : 'hidden' }}>
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold">Mi Carrito</h5>
          <button type="button" className="btn-close" onClick={() => setIsCartOpen(false)} aria-label="Close"></button>
        </div>
        <div className="offcanvas-body d-flex flex-column p-0">
          <div className="flex-grow-1 overflow-auto p-3">
            {cartItems.length === 0 ? (
              <div className="text-center mt-5 text-muted">
                <p className="fs-5 fw-bold">Tu carrito está vacío</p>
                <p>¡Agrega algunos productos para empezar!</p>
              </div>
            ) : (
              <ul className="list-group list-group-flush">
                {cartItems.map((item) => (
                  <li key={item.id} className="list-group-item d-flex align-items-center py-3 px-0 border-bottom">
                    <img src={getProductImage({ nombre: item.producto, imagenUrl: item.imagenUrl })} alt={item.producto} className="rounded object-fit-cover me-3" width="60" height="60" />
                    <div className="flex-grow-1">
                      <h6 className="mb-1 fw-bold text-truncate" style={{maxWidth: '180px'}} title={item.producto}>{item.producto}</h6>
                      <small className="text-muted d-block">Cantidad: {item.cantidad}</small>
                      <span className="text-primary fw-bold">{formatCurrency(item.subtotal ?? item.precioUnitario ?? 0)}</span>
                    </div>
                    <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => removeFromCart(item.id)}>
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="border-top p-4 bg-light mt-auto">
            <div className="d-flex justify-content-between mb-3">
              <span className="fs-5 fw-bold text-muted">Total:</span>
              <span className="fs-4 fw-bold text-dark">{formatCurrency(total)}</span>
            </div>
            <button 
              className="btn btn-dark w-100 fw-bold py-2 shadow-sm" 
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      </div>
      <CheckoutModal show={showCheckout} onHide={() => setShowCheckout(false)} />
    </>
  );
};

export default CartSidebar;
