import React, { useState, useEffect } from 'react';

import api from '../services/api.js';

export default function AdminOrders() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);

  const ESTADOS = [
    'Pendiente',
    'Confirmado',
    'EnPreparacion',
    'Enviado',
    'Entregado',
    'Cancelado'
  ];

  useEffect(() => {
    fetchPedidos();
  }, []);

  const fetchPedidos = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/pedidos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPedidos(Array.isArray(res.data) ? res.data : []);
      setHasFetchError(false);
    } catch (error) {
      console.error("Error detallado:", error.response || error);
      if (error.response && error.response.status === 404) {
        setPedidos([]);
        setHasFetchError(false);
      } else {
        setHasFetchError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEstadoChange = async (id, nuevoEstado) => {
    try {
      const token = localStorage.getItem('token');
      await api.put(`/pedidos/${id}/estado`, { estado: nuevoEstado }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPedidos(pedidos.map(p => (p.id || p.idPedido) === id ? { ...p, estado: nuevoEstado } : p));
      setSuccessMsg(`Estado actualizado a ${nuevoEstado}`);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (error) {
      console.error("Error detallado:", error.response || error);
      // Fallo de actualización puede mantenerse sutil
    }
  };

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
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold mb-0">Gestión de Pedidos</h2>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              <th scope="col">ID Pedido</th>
              <th scope="col">Cliente</th>
              <th scope="col">Fecha</th>
              <th scope="col">Total</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">Cargando pedidos...</td>
              </tr>
            ) : hasFetchError ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">No se pudieron cargar los datos.</td>
              </tr>
            ) : pedidos.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">No hay pedidos registrados.</td>
              </tr>
            ) : (
              pedidos.map(pedido => {
                const pedidoId = pedido.id || pedido.idPedido;
                const clienteInfo = pedido.usuario?.email || pedido.email || pedido.clienteId || pedido.idCliente || 'Desconocido';
                const fecha = new Date(pedido.fechaCreacion || pedido.fecha || Date.now()).toLocaleDateString();
                
                return (
                  <tr key={pedidoId}>
                    <td className="fw-medium text-muted">#{pedidoId}</td>
                    <td className="fw-medium">{clienteInfo}</td>
                    <td className="text-muted">{fecha}</td>
                    <td className="fw-bold text-dark">${parseFloat(pedido.total || 0).toFixed(2)}</td>
                    <td>
                      <span className={`badge ${getStatusColor(pedido.estado)}`}>
                        {pedido.estado || 'Pendiente'}
                      </span>
                    </td>
                    <td>
                      <select 
                        className="form-select form-select-sm shadow-none" 
                        value={pedido.estado || 'Pendiente'} 
                        onChange={(e) => handleEstadoChange(pedidoId, e.target.value)}
                      >
                        {ESTADOS.map(est => (
                          <option key={est} value={est}>{est}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
