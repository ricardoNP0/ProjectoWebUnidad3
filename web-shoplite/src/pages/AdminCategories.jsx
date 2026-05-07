import React, { useState, useEffect } from 'react';

import { FaEdit, FaTrash, FaPlus, FaCheck, FaTimes } from 'react-icons/fa';
import api from '../services/api.js';

export default function AdminCategories() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', descripcion: '', activo: true });
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  useEffect(() => {
    fetchCategorias();
  }, []);

  const fetchCategorias = async () => {
    try {
      const res = await api.get('/categorias');
      setCategorias(res.data);
    } catch (error) {
      setErrorMsg('Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setEditingId(cat.id || cat.idCategoria);
      setFormData({
        nombre: cat.nombre || '',
        descripcion: cat.descripcion || '',
        activo: cat.activo ?? cat.Activo ?? true
      });
    } else {
      setEditingId(null);
      setFormData({ nombre: '', descripcion: '', activo: true });
    }
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de desactivar/eliminar esta categoría?')) {
      try {
        await api.delete(`/categorias/${id}`);
        setSuccessMsg('Categoría eliminada/desactivada correctamente');
        setTimeout(() => setSuccessMsg(null), 3000);
        fetchCategorias();
      } catch (error) {
        setErrorMsg('Error al eliminar categoría');
        setTimeout(() => setErrorMsg(null), 3000);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categorias/${editingId}`, formData);
        setSuccessMsg('Categoría actualizada');
      } else {
        await api.post('/categorias', formData);
        setSuccessMsg('Categoría creada');
      }
      setTimeout(() => setSuccessMsg(null), 3000);
      setShowModal(false);
      fetchCategorias();
    } catch (error) {
      setErrorMsg('Error al guardar categoría');
      setTimeout(() => setErrorMsg(null), 3000);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold mb-0">Gestión de Categorías</h2>
        <button className="btn btn-dark fw-bold d-flex align-items-center" onClick={() => handleOpenModal()}>
          <FaPlus className="me-2" /> Nueva Categoría
        </button>
      </div>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Descripción</th>
              <th scope="col">Estado</th>
              <th scope="col" className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">Cargando categorías...</td>
              </tr>
            ) : categorias.map(cat => {
              const isActive = cat.activo ?? cat.Activo ?? true;
              return (
                <tr key={cat.id || cat.idCategoria}>
                  <td className="fw-medium text-muted">{cat.id || cat.idCategoria}</td>
                  <td className="fw-bold">{cat.nombre}</td>
                  <td className="text-muted text-truncate" style={{ maxWidth: '200px' }}>{cat.descripcion || 'Sin descripción'}</td>
                  <td>
                    {isActive ? (
                      <span className="badge bg-success d-flex align-items-center w-auto d-inline-flex"><FaCheck className="me-1" /> Activo</span>
                    ) : (
                      <span className="badge bg-secondary d-flex align-items-center w-auto d-inline-flex"><FaTimes className="me-1" /> Inactivo</span>
                    )}
                  </td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleOpenModal(cat)}>
                      <FaEdit />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cat.id || cat.idCategoria)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              );
            })}
            {!loading && categorias.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">No hay categorías registradas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">{editingId ? 'Editar Categoría' : 'Nueva Categoría'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Nombre de la Categoría</label>
                    <input type="text" className="form-control" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Descripción</label>
                    <textarea className="form-control" rows="3" value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})}></textarea>
                  </div>
                  <div className="mb-4 form-check form-switch">
                    <input className="form-check-input" type="checkbox" role="switch" id="activoSwitch" checked={formData.activo} onChange={e => setFormData({...formData, activo: e.target.checked})} />
                    <label className="form-check-label fw-semibold" htmlFor="activoSwitch">Estado (Activo/Inactivo)</label>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-light me-2 fw-bold" onClick={() => setShowModal(false)}>Cancelar</button>
                    <button type="submit" className="btn btn-dark fw-bold">{editingId ? 'Guardar Cambios' : 'Crear Categoría'}</button>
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
