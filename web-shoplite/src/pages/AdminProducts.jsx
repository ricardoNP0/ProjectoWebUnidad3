import React, { useState, useEffect } from 'react';

import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import api from '../services/api.js';

export default function AdminProducts() {
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', precio: '', categoria: '', stock: '', imagenUrl: '' });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await api.get('/productos');
      setProductos(response.data);
    } catch (error) {
      setErrorMsg('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (prod = null) => {
    if (prod) {
      setEditingId(prod.id);
      setFormData(prod);
    } else {
      setEditingId(null);
      setFormData({ nombre: '', precio: '', categoria: '', stock: '', imagenUrl: '' });
    }
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await api.delete(`/productos/${id}`);
        setProductos(productos.filter(p => (p.id || p.idProducto) !== id));
        setSuccessMsg('Producto eliminado correctamente');
        setTimeout(() => setSuccessMsg(null), 3000);
      } catch (error) {
        setErrorMsg('Error al eliminar producto');
        setTimeout(() => setErrorMsg(null), 3000);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await api.put(`/productos/${editingId}`, formData);
        setProductos(productos.map(p => (p.id || p.idProducto) === editingId ? res.data : p));
        setSuccessMsg('Producto actualizado');
      } else {
        const res = await api.post('/productos', formData);
        setProductos([...productos, res.data]);
        setSuccessMsg('Producto creado');
      }
      setTimeout(() => setSuccessMsg(null), 3000);
      setShowModal(false);
      fetchProductos(); // Refrescar lista para obtener IDs reales si es necesario
    } catch (error) {
      setErrorMsg('Error al guardar el producto');
      setTimeout(() => setErrorMsg(null), 3000);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold mb-0">Gestión de Productos</h2>
        <button className="btn btn-dark fw-bold d-flex align-items-center" onClick={() => handleOpenModal()}>
          <FaPlus className="me-2" /> Nuevo Producto
        </button>
      </div>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              <th scope="col">Imagen</th>
              <th scope="col">Nombre</th>
              <th scope="col">Categoría</th>
              <th scope="col">Precio</th>
              <th scope="col">Stock</th>
              <th scope="col" className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">Cargando productos...</td>
              </tr>
            ) : productos.map(prod => (
              <tr key={prod.id || prod.idProducto}>
                <td>
                  <img src={prod.imagenUrl || 'https://via.placeholder.com/50'} alt={prod.nombre} className="rounded object-fit-cover" width="50" height="50" />
                </td>
                <td className="fw-medium">{prod.nombre}</td>
                <td>
                  {(!prod.categoria || prod.categoria.Activo === false || prod.categoria.activo === false) 
                    ? <span className="badge bg-secondary">N/C</span> 
                    : <span className="badge bg-secondary">{prod.categoria?.nombre || prod.categoriaNombre || prod.categoria || 'N/C'}</span>}
                </td>
                <td className="fw-bold text-primary">${parseFloat(prod.precio).toFixed(2)}</td>
                <td>
                  <span className={`badge ${parseInt(prod.stock) < 10 ? 'bg-warning text-dark' : 'bg-success'}`}>
                    {prod.stock} unid.
                  </span>
                </td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleOpenModal(prod)}>
                    <FaEdit />
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(prod.id || prod.idProducto)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && productos.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">No hay productos registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal CRUD */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Nombre del Producto</label>
                    <input type="text" className="form-control" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} required />
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Precio</label>
                      <input type="number" step="0.01" className="form-control" value={formData.precio} onChange={e => setFormData({...formData, precio: e.target.value})} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Stock</label>
                      <input type="number" className="form-control" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Categoría</label>
                      <input type="text" className="form-control" value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})} required />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">URL de la Imagen</label>
                    <input type="url" className="form-control" placeholder="https://..." value={formData.imagenUrl} onChange={e => setFormData({...formData, imagenUrl: e.target.value})} required />
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-light me-2 fw-bold" onClick={() => setShowModal(false)}>Cancelar</button>
                    <button type="submit" className="btn btn-dark fw-bold">{editingId ? 'Guardar Cambios' : 'Crear Producto'}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

