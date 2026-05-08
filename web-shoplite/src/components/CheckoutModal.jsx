import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/auth.js';
import api from '../services/api.js';
import { formatCurrency } from '../utils/formatters.js';

const CheckoutModal = ({ show, onHide }) => {
  const { cartItems, createOrder } = useAuth();
  const [formData, setFormData] = useState({ direccionEnvio: '', telefonoContacto: '' });
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [addressMode, setAddressMode] = useState('new');
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingAddresses, setLoadingAddresses] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + Number(item.subtotal ?? item.precioUnitario ?? item.precio ?? 0), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + Number(item.cantidad ?? 1), 0);

  const selectedAddress = useMemo(() => {
    return savedAddresses.find((item) => String(item.id) === String(selectedAddressId));
  }, [savedAddresses, selectedAddressId]);

  useEffect(() => {
    if (!show) return;

    setSuccessMsg('');
    setErrorMsg('');
    setLoadingAddresses(true);

    api.get('/direcciones-envio')
      .then((response) => {
        const addresses = Array.isArray(response.data) ? response.data : [];
        setSavedAddresses(addresses);

        if (addresses.length > 0) {
          const first = addresses[0];
          setAddressMode('saved');
          setSelectedAddressId(String(first.id));
          setFormData({
            direccionEnvio: first.direccion,
            telefonoContacto: first.telefonoContacto
          });
        } else {
          setAddressMode('new');
          setSelectedAddressId('');
          setFormData({ direccionEnvio: '', telefonoContacto: '' });
        }
      })
      .catch(() => {
        setSavedAddresses([]);
        setAddressMode('new');
      })
      .finally(() => setLoadingAddresses(false));
  }, [show]);

  useEffect(() => {
    if (addressMode !== 'saved' || !selectedAddress) return;

    setFormData({
      direccionEnvio: selectedAddress.direccion,
      telefonoContacto: selectedAddress.telefonoContacto
    });
  }, [addressMode, selectedAddress]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    try {
      const pedido = await createOrder(formData);
      setSuccessMsg(`Pedido #${pedido.id} confirmado. ${pedido.message}`);
      setTimeout(() => {
        setSuccessMsg('');
        onHide();
      }, 3200);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'No se pudo crear el pedido');
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block shop-modal-backdrop" tabIndex="-1" role="dialog" aria-modal="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">Confirmar pedido</h5>
            <button type="button" className="btn-close" onClick={onHide} aria-label="Cerrar"></button>
          </div>
          <div className="modal-body p-4">
            {successMsg ? (
              <div className="alert alert-success text-center py-4">
                <h5 className="fw-bold mb-2">Pedido registrado</h5>
                <p className="mb-0">{successMsg}</p>
              </div>
            ) : (
              <>
                {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

                <div className="checkout-summary mb-4">
                  <h6 className="fw-bold mb-3">Resumen de compra</h6>
                  <div className="checkout-items">
                    {cartItems.map((item) => (
                      <div className="checkout-item" key={item.id}>
                        <span>{item.producto}</span>
                        <span>{item.cantidad} x {formatCurrency(item.precioUnitario ?? 0)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between text-muted mt-3">
                    <span>Productos</span>
                    <span>{totalItems} unid.</span>
                  </div>
                  <div className="d-flex justify-content-between fw-bold fs-5 mt-2 pt-2 border-top">
                    <span>Total a pagar</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  {loadingAddresses ? (
                    <div className="alert alert-light border">Cargando direcciones guardadas...</div>
                  ) : savedAddresses.length > 0 && (
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Dirección de envío</label>
                      <div className="btn-group w-100 mb-2" role="group" aria-label="Tipo de dirección">
                        <button
                          type="button"
                          className={`btn ${addressMode === 'saved' ? 'btn-dark' : 'btn-outline-dark'}`}
                          onClick={() => setAddressMode('saved')}
                        >
                          Usar guardada
                        </button>
                        <button
                          type="button"
                          className={`btn ${addressMode === 'new' ? 'btn-dark' : 'btn-outline-dark'}`}
                          onClick={() => {
                            setAddressMode('new');
                            setSelectedAddressId('');
                            setFormData({ direccionEnvio: '', telefonoContacto: '' });
                          }}
                        >
                          Nueva dirección
                        </button>
                      </div>

                      {addressMode === 'saved' && (
                        <select
                          className="form-select"
                          value={selectedAddressId}
                          onChange={(event) => setSelectedAddressId(event.target.value)}
                        >
                          {savedAddresses.map((address) => (
                            <option key={address.id} value={address.id}>
                              {address.direccion} - {address.telefonoContacto}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Dirección exacta</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.direccionEnvio}
                      onChange={event => setFormData({ ...formData, direccionEnvio: event.target.value })}
                      required
                      disabled={addressMode === 'saved'}
                      placeholder="Ej. Av. Principal 123, barrio, referencia"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Teléfono de contacto</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={formData.telefonoContacto}
                      onChange={event => setFormData({ ...formData, telefonoContacto: event.target.value })}
                      required
                      disabled={addressMode === 'saved'}
                      placeholder="Ej. 70000000"
                    />
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light fw-bold" onClick={onHide}>Cancelar</button>
                    <button type="submit" className="btn btn-dark fw-bold">Confirmar pedido</button>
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
