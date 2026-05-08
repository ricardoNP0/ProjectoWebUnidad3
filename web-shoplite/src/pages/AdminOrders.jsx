import { useEffect, useMemo, useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaSearch, FaWhatsapp } from 'react-icons/fa';

import api from '../services/api.js';
import { getProductImage } from '../data/productImages.js';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters.js';

const ESTADOS = [
  'Pendiente',
  'Confirmado',
  'EnPreparacion',
  'Enviado',
  'Entregado',
  'Cancelado'
];

export default function AdminOrders() {
  const [pedidos, setPedidos] = useState([]);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const fetchPedidos = async () => {
    try {
      const res = await api.get('/pedidos');
      setPedidos(Array.isArray(res.data) ? res.data : []);
      setHasFetchError(false);
    } catch (error) {
      console.error('Error detallado:', error.response || error);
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

  useEffect(() => {
    fetchPedidos();
  }, []);

  const handleEstadoChange = async (id, nuevoEstado) => {
    try {
      await api.put(`/pedidos/${id}/estado`, { estado: nuevoEstado });
      setPedidos((currentPedidos) => currentPedidos.map((pedido) => {
        const pedidoId = pedido.id || pedido.idPedido;
        return pedidoId === id ? { ...pedido, estado: nuevoEstado } : pedido;
      }));
      setSelectedPedido((currentPedido) => {
        if (!currentPedido) return currentPedido;
        const currentId = currentPedido.id || currentPedido.idPedido;
        return currentId === id ? { ...currentPedido, estado: nuevoEstado } : currentPedido;
      });
      setSuccessMsg(`Estado actualizado a ${formatStatus(nuevoEstado)}`);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (error) {
      console.error('Error detallado:', error.response || error);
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

  const filteredPedidos = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();

    return pedidos.filter((pedido) => {
      const cliente = pedido.cliente || pedido.usuario || {};
      const fechaValor = pedido.fechaPedido || pedido.fechaCreacion || pedido.fecha;
      const fechaIso = fechaValor ? new Date(fechaValor).toISOString().slice(0, 10) : '';
      const pedidoId = pedido.id || pedido.idPedido;
      const text = [
        pedidoId,
        cliente.nombre,
        cliente.apellido,
        cliente.email,
        pedido.email,
        pedido.direccionEnvio,
        pedido.telefonoContacto,
        pedido.estado
      ].join(' ').toLowerCase();

      const matchesStatus = statusFilter === 'Todos' || pedido.estado === statusFilter;
      const matchesDate = !dateFilter || fechaIso === dateFilter;
      const matchesSearch = !cleanSearch || text.includes(cleanSearch);
      return matchesStatus && matchesDate && matchesSearch;
    });
  }, [dateFilter, pedidos, searchTerm, statusFilter]);

  const summary = useMemo(() => {
    const total = filteredPedidos.reduce((sum, pedido) => sum + Number(pedido.total || 0), 0);
    const pendientes = filteredPedidos.filter((pedido) => pedido.estado === 'Pendiente').length;
    const enCurso = filteredPedidos.filter((pedido) => ['Confirmado', 'EnPreparacion', 'Enviado'].includes(pedido.estado)).length;
    const entregados = filteredPedidos.filter((pedido) => pedido.estado === 'Entregado').length;

    return { total, pendientes, enCurso, entregados };
  }, [filteredPedidos]);

  const getClienteName = (pedido) => {
    const cliente = pedido.cliente || pedido.usuario || {};
    const fullName = `${cliente.nombre || ''} ${cliente.apellido || ''}`.trim();
    return fullName || cliente.email || pedido.email || 'Cliente sin nombre';
  };

  const getClienteEmail = (pedido) => {
    const cliente = pedido.cliente || pedido.usuario || {};
    return cliente.email || pedido.email || 'Sin correo';
  };

  const getWhatsappNumber = (phone) => {
    const cleanPhone = String(phone || '').replace(/\D/g, '');
    return cleanPhone.startsWith('591') ? cleanPhone : `591${cleanPhone}`;
  };

  return (
    <div className="admin-orders-page">
      <div className="admin-page-header">
        <div>
          <span className="shop-eyebrow text-dark">Operaciones</span>
          <h2>Gestión de pedidos</h2>
          <p>Filtra, revisa datos de envío y actualiza el estado de cada compra.</p>
        </div>
        <button className="btn btn-outline-dark fw-bold" type="button" onClick={fetchPedidos}>
          Actualizar
        </button>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="admin-summary-grid">
        <div className="admin-summary-card">
          <span>Pedidos visibles</span>
          <strong>{filteredPedidos.length}</strong>
        </div>
        <div className="admin-summary-card">
          <span>Pendientes</span>
          <strong>{summary.pendientes}</strong>
        </div>
        <div className="admin-summary-card">
          <span>En curso</span>
          <strong>{summary.enCurso}</strong>
        </div>
        <div className="admin-summary-card">
          <span>Total filtrado</span>
          <strong>{formatCurrency(summary.total)}</strong>
        </div>
      </div>

      <div className="admin-filter-bar">
        <div className="admin-search-field">
          <FaSearch />
          <input
            type="search"
            className="form-control"
            placeholder="Buscar por cliente, correo, teléfono, dirección o ID"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        <select className="form-select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="Todos">Todos los estados</option>
          {ESTADOS.map((estado) => (
            <option key={estado} value={estado}>{formatStatus(estado)}</option>
          ))}
        </select>
        <input className="form-control" type="date" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} />
        <button className="btn btn-light fw-bold" type="button" onClick={() => {
          setSearchTerm('');
          setStatusFilter('Todos');
          setDateFilter('');
        }}>
          Limpiar
        </button>
      </div>

      <div className="admin-orders-table">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Pedido</th>
                <th scope="col">Cliente</th>
                <th scope="col">Contacto</th>
                <th scope="col">Fecha</th>
                <th scope="col">Total</th>
                <th scope="col">Estado</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">Cargando pedidos...</td>
                </tr>
              ) : hasFetchError ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No se pudieron cargar los datos.</td>
                </tr>
              ) : filteredPedidos.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No hay pedidos para esos filtros.</td>
                </tr>
              ) : (
                filteredPedidos.map((pedido) => {
                  const pedidoId = pedido.id || pedido.idPedido;
                  const fechaValor = pedido.fechaPedido || pedido.fechaCreacion || pedido.fecha;

                  return (
                    <tr key={pedidoId}>
                      <td className="fw-bold">#{pedidoId}</td>
                      <td>
                        <strong className="d-block">{getClienteName(pedido)}</strong>
                        <span className="text-muted small">{getClienteEmail(pedido)}</span>
                      </td>
                      <td>
                        <span className="d-block">{pedido.telefonoContacto || 'Sin teléfono'}</span>
                        <span className="text-muted small text-truncate d-inline-block admin-address-preview">{pedido.direccionEnvio || 'Sin dirección'}</span>
                      </td>
                      <td className="text-muted">{formatDate(fechaValor)}</td>
                      <td className="fw-bold text-dark">{formatCurrency(pedido.total)}</td>
                      <td>
                        <span className={`badge ${getStatusColor(pedido.estado)}`}>
                          {formatStatus(pedido.estado)}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2 align-items-center">
                          <select
                            className="form-select form-select-sm shadow-none admin-status-select"
                            value={pedido.estado || 'Pendiente'}
                            onChange={(event) => handleEstadoChange(pedidoId, event.target.value)}
                          >
                            {ESTADOS.map((estado) => (
                              <option key={estado} value={estado}>{formatStatus(estado)}</option>
                            ))}
                          </select>
                          <button className="btn btn-sm btn-outline-dark fw-bold" type="button" onClick={() => setSelectedPedido(pedido)}>
                            Ver
                          </button>
                        </div>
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
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0">
                <div>
                  <span className="shop-eyebrow text-dark">Pedido #{selectedPedido.id || selectedPedido.idPedido}</span>
                  <h5 className="modal-title fw-bold">Detalle operativo del pedido</h5>
                </div>
                <button type="button" className="btn-close" onClick={() => setSelectedPedido(null)} aria-label="Cerrar"></button>
              </div>
              <div className="modal-body pt-0">
                <div className="admin-order-detail-grid">
                  <div className="admin-contact-card">
                    <h6>Cliente</h6>
                    <strong>{getClienteName(selectedPedido)}</strong>
                    <span>{getClienteEmail(selectedPedido)}</span>
                  </div>
                  <div className="admin-contact-card">
                    <h6><FaPhoneAlt /> Teléfono</h6>
                    <strong>{selectedPedido.telefonoContacto || 'Sin teléfono'}</strong>
                    {selectedPedido.telefonoContacto && (
                      <a className="btn btn-success btn-sm fw-bold mt-2" href={`https://wa.me/${getWhatsappNumber(selectedPedido.telefonoContacto)}`} target="_blank" rel="noreferrer">
                        <FaWhatsapp /> Escribir por WhatsApp
                      </a>
                    )}
                  </div>
                  <div className="admin-contact-card">
                    <h6><FaMapMarkerAlt /> Dirección</h6>
                    <strong>{selectedPedido.direccionEnvio || 'Sin dirección registrada'}</strong>
                  </div>
                  <div className="admin-contact-card">
                    <h6>Estado</h6>
                    <select
                      className="form-select"
                      value={selectedPedido.estado || 'Pendiente'}
                      onChange={(event) => handleEstadoChange(selectedPedido.id || selectedPedido.idPedido, event.target.value)}
                    >
                      {ESTADOS.map((estado) => (
                        <option key={estado} value={estado}>{formatStatus(estado)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-order-products mt-4">
                  <h6 className="fw-bold mb-3">Productos del pedido</h6>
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

                <div className="admin-order-total">
                  <span>Total del pedido</span>
                  <strong>{formatCurrency(selectedPedido.total)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
