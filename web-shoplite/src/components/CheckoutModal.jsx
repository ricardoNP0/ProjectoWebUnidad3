import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const CheckoutModal = ({ show, onHide }) => {
  const { cartItems, emptyCart } = useAuth();
  const [formData, setFormData] = useState({ direccion: '', telefono: '' });
  const [successMsg, setSuccessMsg] = useState('');

  const total = cartItems.reduce((sum, item) => sum + parseFloat(item.precio), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación
    setSuccessMsg('Pedido confirmado exitosamente');
    emptyCart();
    setTimeout(() => {
      setSuccessMsg('');
      onHide();
    }, 2000);
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">Confirmar Pedido</h5>
            <button type="button" className="btn-close" onClick={onHide} aria-label="Close"></button>
          </div>
          <div className="modal-body p-4">
            {successMsg ? (
              <div className="alert alert-success text-center py-4">
                <h5 className="fw-bold mb-0">{successMsg}</h5>
              </div>
            ) : (
              <>
                <div className="mb-4 bg-light p-3 rounded">
                  <h6 className="fw-bold mb-2">Resumen de Compra</h6>
                  <div className="d-flex justify-content-between text-muted mb-1">
                    <span>Productos:</span>
                    <span>{cartItems.length} unid.</span>
                  </div>
                  <div className="d-flex justify-content-between text-dark fw-bold fs-5 mt-2 pt-2 border-top">
                    <span>Total a Pagar:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Dirección de Envío</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={formData.direccion} 
                      onChange={e => setFormData({...formData, direccion: e.target.value})} 
                      required 
                      placeholder="Ej. Av. Principal 123"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Teléfono de Contacto</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      value={formData.telefono} 
                      onChange={e => setFormData({...formData, telefono: e.target.value})} 
                      required 
                      placeholder="Ej. +1 234 567 890"
                    />
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-light me-2 fw-bold" onClick={onHide}>Cancelar</button>
                    <button type="submit" className="btn btn-dark fw-bold">Confirmar Pedido</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
