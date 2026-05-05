import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <section className="card">
      <h1>Panel administrador</h1>
      <div className="admin-links">
        <Link className="button secondary" to="/admin/productos">
          Productos
        </Link>
        <Link className="button secondary" to="/admin/categorias">
          Categorias
        </Link>
        <Link className="button secondary" to="/admin/pedidos">
          Pedidos
        </Link>
      </div>
    </section>
  )
}

