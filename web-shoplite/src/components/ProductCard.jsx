import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const ProductCard = ({ producto }) => {
  const { addToCart } = useAuth();
  const imageUrl = producto.imagenUrl || 'https://via.placeholder.com/400x400.png?text=Sin+Imagen';

  return (
    <div className="card h-100 shadow-sm border-0">
      <img src={imageUrl} alt={producto.nombre} className="card-img-top object-fit-cover" style={{height: '200px'}} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={producto.nombre}>{producto.nombre}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {(!producto.categoria || producto.categoria.Activo === false || producto.categoria.activo === false) 
            ? <span className="badge bg-secondary">N/C</span> 
            : (producto.categoria?.nombre || producto.categoriaNombre || producto.categoria || <span className="badge bg-secondary">N/C</span>)}
        </h6>
        <p className="card-text fs-4 fw-bold text-dark mt-auto mb-3">
          ${parseFloat(producto.precio).toFixed(2)}
        </p>
        <button 
          className="btn btn-dark w-100 fw-bold py-2 shadow-sm"
          onClick={() => addToCart(producto)}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
