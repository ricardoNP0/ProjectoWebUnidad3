import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { getProductImage } from '../data/productImages.js';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters.js';

export default function MyOrders() {
  const [pedidos, setPedidos] = useState([]);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchMisPedidos = async () => {
      try {
        const res = await api.get('/pedidos/mis-pedidos');
        setPedidos(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error('Error detallado:', error.response || error);
        if (error.response && error.response.status === 404) {
          setPedidos([]);
        } else {
          setHasError(true);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchMisPedidos();
  }, []);

  const getStatusColor = (estado) => {
    switch (estado) {
      case 'Pendiente': return 'bg-warning text-dark';
      case 'Confirmado': return 'bg-info text-dark';
      case 'EnPreparacion': return 'bg-primary';
      case 'Enviado': return 'bg-secondary';
      case 'Entregado': return 'bg-success';
      case 'Cancelado': return 'bg-danger';
      default: return 'bg-light text-dark';
    }
  };

  return (
    <div className="container py-5">
      <div className="shop-orders-panel">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="shop-eyebrow text-dark">Historial</span>
            <h2 className="h4 fw-bold mb-0">Mis pedidos</h2>
          </div>
          <span className="text-muted fw-semibold">{pedidos.length} pedido{pedidos.length === 1 ? '' : 's'}</span>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th scope="col">Pedido</th>
                <th scope="col">Fecha</th>
                <th scope="col">Total</th>
                <th scope="col">Estado</th>
                <th scope="col" className="text-end">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">Cargando tus pedidos...</td>
                </tr>
              ) : hasError ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">No se pudieron cargar los datos.</td>
                </tr>
              ) : pedidos.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">No hay pedidos registrados.</td>
                </tr>
              ) : (
                pedidos.map(pedido => {
                  const pedidoId = pedido.id || pedido.idPedido;
                  const fechaValor = pedido.fechaPedido || pedido.fechaCreacion || pedido.fecha;

                  return (
                    <tr key={pedidoId} className="shop-order-row" onClick={() => setSelectedPedido(pedido)}>
                      <td className="fw-bold">#{pedidoId}</td>
                      <td className="text-muted">{formatDate(fechaValor)}</td>
                      <td className="fw-bold">{formatCurrency(pedido.total)}</td>
                      <td>
                        <span className={`badge ${getStatusColor(pedido.estado)}`}>
                          {formatStatus(pedido.estado)}
                        </span>
                      </td>
                      <td className="text-end">
                        <button type="button" className="btn btn-sm btn-outline-dark fw-bold" onClick={(event) => {
                          event.stopPropagation();
                          setSelectedPedido(pedido);
                        }}>
                          Ver detalle
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedPedido && (
        <div className="modal fade show d-block shop-modal-backdrop" tabIndex="-1" role="dialog" aria-modal="true">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0">
                <div>
                  <span className="shop-eyebrow text-dark">Pedido #{selectedPedido.id}</span>
                  <h5 className="modal-title fw-bold">Detalle del pedido</h5>
                </div>
                <button type="button" className="btn-close" onClick={() => setSelectedPedido(null)} aria-label="Cerrar"></button>
              </div>
              <div className="modal-body pt-0">
                <div className="order-detail-grid mb-4">
                  <div>
                    <span className="text-muted d-block">Estado</span>
                    <span className={`badge ${getStatusColor(selectedPedido.estado)}`}>{formatStatus(selectedPedido.estado)}</span>
                  </div>
                  <div>
                    <span className="text-muted d-block">Envío</span>
                    <strong>{selectedPedido.direccionEnvio || 'Sin dirección'}</strong>
                  </div>
                  <div>
                    <span className="text-muted d-block">Contacto</span>
                    <strong>{selectedPedido.telefonoContacto || 'Sin teléfono'}</strong>
                  </div>
                </div>

                <div className="order-detail-list">
                  {(selectedPedido.detalles || selectedPedido.Detalles || []).map((detalle) => (
                    <div className="order-detail-item" key={detalle.id}>
                      <img src={getProductImage({ nombre: detalle.producto, imagenUrl: detalle.imagenUrl })} alt={detalle.producto} />
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-1">{detalle.producto}</h6>
                        <p className="text-muted mb-0">{detalle.descripcion}</p>
                      </div>
                      <div className="text-end">
                        <span className="d-block text-muted">{detalle.cantidad} unid.</span>
                        <strong>{formatCurrency(detalle.subtotal)}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex justify-content-between fw-bold fs-5 border-top pt-3 mt-3">
                  <span>Total pagado</span>
                  <span>{formatCurrency(selectedPedido.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
