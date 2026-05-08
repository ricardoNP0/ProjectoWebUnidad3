import { useEffect, useState } from 'react';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import api from '../services/api.js';
import { formatCurrency } from '../utils/formatters.js';
import { getProductImage } from '../data/productImages.js';

export default function AdminProducts() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    imagenUrl: '',
    categoriaId: ''
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const fetchData = async () => {
    try {
      const [productosResponse, categoriasResponse] = await Promise.all([
        api.get('/productos'),
        api.get('/categorias')
      ]);
      setProductos(productosResponse.data);
      setCategorias(categoriasResponse.data);
    } catch {
      setErrorMsg('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleOpenModal = (prod = null) => {
    if (prod) {
      setEditingId(prod.id);
      setFormData({
        nombre: prod.nombre || '',
        descripcion: prod.descripcion || '',
        precio: prod.precio || '',
        stock: prod.stock || '',
        imagenUrl: prod.imagenUrl || '',
        categoriaId: prod.categoriaId || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        imagenUrl: '',
        categoriaId: categorias[0]?.id || ''
      });
    }
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await api.delete(`/productos/${id}`);
        setSuccessMsg('Producto eliminado correctamente');
        await fetchData();
      } catch (error) {
        setErrorMsg(error.response?.data?.message || 'Error al eliminar producto');
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio: Number(formData.precio),
      stock: Number(formData.stock),
      imagenUrl: formData.imagenUrl,
      categoriaId: Number(formData.categoriaId),
      activo: true
    };

    try {
      if (editingId) {
        await api.put(`/productos/${editingId}`, payload);
        setSuccessMsg('Producto actualizado');
      } else {
        await api.post('/productos', payload);
        setSuccessMsg('Producto creado');
      }
      setShowModal(false);
      await fetchData();
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error al guardar el producto');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold mb-0">Gestión de productos</h2>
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
              <tr key={prod.id}>
                <td>
                  <img src={getProductImage(prod)} alt={prod.nombre} className="rounded object-fit-cover" width="50" height="50" />
                </td>
                <td className="fw-medium">{prod.nombre}</td>
                <td><span className="badge bg-secondary">{prod.categoria || 'N/C'}</span></td>
                <td className="fw-bold text-primary">{formatCurrency(prod.precio)}</td>
                <td>
                  <span className={`badge ${Number(prod.stock) < 10 ? 'bg-warning text-dark' : 'bg-success'}`}>
                    {prod.stock} unid.
                  </span>
                </td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleOpenModal(prod)}>
                    <FaEdit />
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(prod.id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
                    <input type="text" className="form-control" value={formData.nombre} onChange={event => setFormData({ ...formData, nombre: event.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Descripción</label>
                    <textarea className="form-control" value={formData.descripcion} onChange={event => setFormData({ ...formData, descripcion: event.target.value })} />
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Precio</label>
                      <input type="number" step="0.01" className="form-control" value={formData.precio} onChange={event => setFormData({ ...formData, precio: event.target.value })} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Stock</label>
                      <input type="number" className="form-control" value={formData.stock} onChange={event => setFormData({ ...formData, stock: event.target.value })} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Categoría</label>
                      <select className="form-select" value={formData.categoriaId} onChange={event => setFormData({ ...formData, categoriaId: event.target.value })} required>
                        <option value="">Seleccionar</option>
                        {categorias.map(categoria => (
                          <option key={categoria.id} value={categoria.id}>{categoria.nombre}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">URL de la Imagen</label>
                    <input type="url" className="form-control" placeholder="https://..." value={formData.imagenUrl} onChange={event => setFormData({ ...formData, imagenUrl: event.target.value })} />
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
