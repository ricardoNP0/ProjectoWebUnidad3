import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaChartLine, FaCheckCircle, FaClipboardList, FaClock, FaTags } from 'react-icons/fa';

import api from '../services/api.js';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters.js';

export default function AdminDashboard() {
  const [summary, setSummary] = useState({
    totalProductos: 0,
    totalPedidos: 0,
    totalVendido: 0
  });
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/resumen').catch(() => ({ data: {} })),
      api.get('/pedidos').catch(() => ({ data: [] }))
    ])
      .then(([summaryResponse, ordersResponse]) => {
        setSummary(summaryResponse.data || {});
        setPedidos(Array.isArray(ordersResponse.data) ? ordersResponse.data : []);
      })
      .finally(() => setLoading(false));
  }, []);

  const metrics = useMemo(() => {
    const pendientes = pedidos.filter((pedido) => pedido.estado === 'Pendiente').length;
    const enCurso = pedidos.filter((pedido) => ['Confirmado', 'EnPreparacion', 'Enviado'].includes(pedido.estado)).length;
    const entregados = pedidos.filter((pedido) => pedido.estado === 'Entregado').length;
    const cancelados = pedidos.filter((pedido) => pedido.estado === 'Cancelado').length;
    const recentOrders = [...pedidos].slice(0, 5);

    return { pendientes, enCurso, entregados, cancelados, recentOrders };
  }, [pedidos]);

  return (
    <section className="admin-dashboard">
      <div className="admin-hero-panel">
        <div>
          <span className="shop-eyebrow">Resumen ejecutivo</span>
          <h1>Panel administrador</h1>
          <p>Control central de catálogo, pedidos, estados de entrega y ventas activas de ShopLite.</p>
        </div>
        <Link className="btn btn-light fw-bold" to="/admin/pedidos">
          Revisar pedidos
        </Link>
      </div>

      <div className="admin-summary-grid dashboard-summary-grid">
        <div className="admin-summary-card metric-products">
          <span>Productos activos</span>
          <strong>{loading ? '...' : summary.totalProductos}</strong>
          <small>Catálogo disponible para clientes</small>
          <FaBox />
        </div>
        <div className="admin-summary-card metric-orders">
          <span>Pedidos registrados</span>
          <strong>{loading ? '...' : summary.totalPedidos}</strong>
          <small>Compras creadas en la tienda</small>
          <FaClipboardList />
        </div>
        <div className="admin-summary-card metric-sales">
          <span>Ventas no canceladas</span>
          <strong className="currency-value">{loading ? '...' : formatCurrency(summary.totalVendido)}</strong>
          <small>Total acumulado válido</small>
          <FaChartLine />
        </div>
        <div className="admin-summary-card metric-pending">
          <span>Pedidos pendientes</span>
          <strong>{loading ? '...' : metrics.pendientes}</strong>
          <small>Requieren revisión del equipo</small>
          <FaClock />
        </div>
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-dashboard-panel">
          <div className="admin-panel-header">
            <div>
              <span className="shop-eyebrow text-dark">Operación</span>
              <h2>Estado de pedidos</h2>
            </div>
          </div>
          <div className="admin-status-board">
            <div><span>Pendientes</span><strong>{metrics.pendientes}</strong></div>
            <div><span>En curso</span><strong>{metrics.enCurso}</strong></div>
            <div><span>Entregados</span><strong>{metrics.entregados}</strong></div>
            <div><span>Cancelados</span><strong>{metrics.cancelados}</strong></div>
          </div>
        </div>

        <div className="admin-dashboard-panel">
          <div className="admin-panel-header">
            <div>
              <span className="shop-eyebrow text-dark">Últimos movimientos</span>
              <h2>Pedidos recientes</h2>
            </div>
            <Link to="/admin/pedidos" className="btn btn-sm btn-outline-dark fw-bold">Ver todos</Link>
          </div>
          <div className="admin-recent-list">
            {loading ? (
              <p className="text-muted mb-0">Cargando pedidos...</p>
            ) : metrics.recentOrders.length === 0 ? (
              <p className="text-muted mb-0">Todavía no hay pedidos registrados.</p>
            ) : (
              metrics.recentOrders.map((pedido) => (
                <div className="admin-recent-row" key={pedido.id || pedido.idPedido}>
                  <div>
                    <strong>Pedido #{pedido.id || pedido.idPedido}</strong>
                    <span>{pedido.cliente?.email || 'Cliente sin correo'} · {formatDate(pedido.fechaPedido)}</span>
                  </div>
                  <div className="text-end">
                    <strong>{formatCurrency(pedido.total)}</strong>
                    <span>{formatStatus(pedido.estado)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="admin-action-grid">
        <Link className="admin-action-card" to="/admin/productos">
          <FaBox />
          <strong>Productos</strong>
          <span>Crear, editar stock, precios e imágenes.</span>
        </Link>
        <Link className="admin-action-card" to="/admin/categorias">
          <FaTags />
          <strong>Categorías</strong>
          <span>Organizar el catálogo por secciones.</span>
        </Link>
        <Link className="admin-action-card" to="/admin/pedidos">
          <FaCheckCircle />
          <strong>Pedidos</strong>
          <span>Filtrar, contactar clientes y actualizar estados.</span>
        </Link>
      </div>
    </section>
  );
}
