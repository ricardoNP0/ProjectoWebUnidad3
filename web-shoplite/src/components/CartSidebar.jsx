import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { FaTrash, FaTimes } from 'react-icons/fa';
import CheckoutModal from './CheckoutModal.jsx';

const CartSidebar = () => {
  const { cartItems, removeFromCart, isCartOpen, setIsCartOpen } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const total = cartItems.reduce((sum, item) => sum + parseFloat(item.precio), 0);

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
                {cartItems.map((item, index) => (
                  <li key={index} className="list-group-item d-flex align-items-center py-3 px-0 border-bottom">
                    <img src={item.imagenUrl || 'https://via.placeholder.com/50'} alt={item.nombre} className="rounded object-fit-cover me-3" width="60" height="60" />
                    <div className="flex-grow-1">
                      <h6 className="mb-1 fw-bold text-truncate" style={{maxWidth: '180px'}} title={item.nombre}>{item.nombre}</h6>
                      <span className="text-primary fw-bold">${parseFloat(item.precio).toFixed(2)}</span>
                    </div>
                    <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => removeFromCart(index)}>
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
              <span className="fs-4 fw-bold text-dark">${total.toFixed(2)}</span>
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
