import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <h3>{product.nombre}</h3>
      <p className="muted">{product.categoria}</p>
      <p>Bs {product.precio}</p>
      <div className="admin-links">
        <Link className="button secondary" to={`/productos/${product.id}`}>
          Ver detalle
        </Link>
        <button className="button" type="button">
          Agregar
        </button>
      </div>
    </article>
  )
}

