import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/auth.js';
import { getProductImage } from '../data/productImages.js';
import { formatCurrency } from '../utils/formatters.js';

const ProductCard = ({ producto }) => {
  const { addToCart } = useAuth();
  const [confirmation, setConfirmation] = useState(null);
  const imageUrl = getProductImage(producto);
  const category = producto.categoria?.nombre || producto.categoriaNombre || producto.categoria || 'N/C';

  const handleAddToCart = async () => {
    const result = await addToCart(producto);
    if (!result) return;

    setConfirmation({
      name: producto.nombre,
      quantity: result.quantity
    });
  };

  return (
    <>
      <article className="shop-product-card h-100">
        <Link to={`/producto/${producto.id}`} className="shop-product-media" aria-label={`Ver detalle de ${producto.nombre}`}>
          <img src={imageUrl} alt={producto.nombre} />
        </Link>
        <div className="shop-product-body">
          <span className="shop-product-category">{category}</span>
          <h3 className="shop-product-title" title={producto.nombre}>{producto.nombre}</h3>
          <p className="shop-product-description">{producto.descripcion}</p>
          <p className="shop-product-price">
            {formatCurrency(producto.precio)}
          </p>
          <div className="d-grid gap-2 mt-auto">
            <Link className="btn btn-outline-dark fw-bold" to={`/producto/${producto.id}`}>
              Ver detalle
            </Link>
            <button
              className="btn btn-dark fw-bold"
              onClick={handleAddToCart}
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </article>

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
    </>
  );
};

export default ProductCard;
