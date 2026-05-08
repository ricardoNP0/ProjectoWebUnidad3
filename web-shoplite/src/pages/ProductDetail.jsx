import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/auth.js';
import api from '../services/api.js';
import { getProductImage } from '../data/productImages.js';
import { formatCurrency } from '../utils/formatters.js';

function buildAiDescription(producto) {
  const category = producto.categoria || 'la tienda';
  const baseDescription = producto.descripcion || 'Producto seleccionado del catálogo ShopLite.';
  return `Descripción generada con IA: ${producto.nombre} es una opción práctica dentro de ${category}. ${baseDescription} Por su precio, stock disponible y uso esperado, encaja bien para compras rápidas donde se busca resolver una necesidad concreta sin complicar el proceso.`;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useAuth();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    let isActive = true;

    async function loadProduct() {
      try {
        const response = await api.get(`/productos/${id}`);
        if (isActive) {
          setProducto(response.data);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isActive = false;
    };
  }, [id]);

  const aiDescription = useMemo(() => {
    return producto ? buildAiDescription(producto) : '';
  }, [producto]);

  const handleAddToCart = async () => {
    const result = await addToCart(producto);
    if (!result) return;

    setConfirmation({
      name: producto.nombre,
      quantity: result.quantity
    });
  };

  if (loading) {
    return <div className="container py-5 text-center text-muted">Cargando producto...</div>;
  }

  if (!producto) {
    return <div className="container py-5 alert alert-warning">Producto no encontrado.</div>;
  }

  return (
    <section className="container py-5">
      <div className="product-detail-layout">
        <div>
          <img src={getProductImage(producto)} alt={producto.nombre} className="img-fluid rounded product-detail-image" />
        </div>
        <div>
          <span className="badge bg-secondary mb-3">{producto.categoria}</span>
          <h1 className="fw-bold">{producto.nombre}</h1>
          <p className="text-muted fs-5">{producto.descripcion}</p>
          <p className="display-6 fw-bold">{formatCurrency(producto.precio)}</p>
          <p className="text-muted">Stock disponible: {producto.stock}</p>

          <div className="product-ai-note">
            <h2>Descripción generada con IA</h2>
            <p>{aiDescription}</p>
          </div>

          <button className="btn btn-dark btn-lg fw-bold" type="button" onClick={handleAddToCart}>
            Agregar al carrito
          </button>
        </div>
      </div>

      {confirmation && (
        <div className="modal fade show d-block shop-modal-backdrop" tabIndex="-1" role="dialog" aria-modal="true">
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content border-0 shadow">
              <div className="modal-body p-4 text-center">
                <h5 className="fw-bold mb-2">Producto agregado</h5>
                <p className="text-muted mb-3">{confirmation.name}</p>
                <p className="mb-4">Cantidad en carrito: <strong>{confirmation.quantity}</strong></p>
                <button type="button" className="btn btn-dark w-100 fw-bold" onClick={() => setConfirmation(null)}>
                  Entendido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
