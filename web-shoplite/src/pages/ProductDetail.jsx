export default function ProductDetail() {
  return (
    <section className="card">
      <h1>Detalle de producto</h1>
      <p className="muted">Aqui se conectara GET /api/productos/:id.</p>
      <button className="button" type="button">
        Agregar al carrito
      </button>
    </section>
  )
}

