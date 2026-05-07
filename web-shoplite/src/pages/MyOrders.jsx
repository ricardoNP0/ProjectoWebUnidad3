import React, { useState, useEffect } from 'react';
import api from '../services/api.js';

export default function MyOrders() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchMisPedidos = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/pedidos/mis-pedidos', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPedidos(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Error detallado:", error.response || error);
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
      <div className="bg-white p-4 rounded shadow-sm">
        <h2 className="h4 fw-bold mb-4">Mis Pedidos</h2>

        <div className="table-responsive">
          <table className="table table-hover align-middle border">
            <thead className="table-light">
              <tr>
                <th scope="col">ID Pedido</th>
                <th scope="col">Fecha</th>
                <th scope="col">Total</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-muted">Cargando tus pedidos...</td>
                </tr>
              ) : hasError ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-muted">No se pudieron cargar los datos.</td>
                </tr>
              ) : pedidos.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-muted">No hay pedidos registrados.</td>
                </tr>
              ) : (
                pedidos.map(pedido => {
                  const pedidoId = pedido.id || pedido.idPedido;
                  const fecha = new Date(pedido.fechaCreacion || pedido.fecha || Date.now()).toLocaleDateString();
                  
                  return (
                    <tr key={pedidoId}>
                      <td className="fw-medium text-muted">#{pedidoId}</td>
                      <td className="text-muted">{fecha}</td>
                      <td className="fw-bold text-dark">${parseFloat(pedido.total || 0).toFixed(2)}</td>
                      <td>
                        <span className={`badge ${getStatusColor(pedido.estado)}`}>
                          {pedido.estado || 'Pendiente'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
