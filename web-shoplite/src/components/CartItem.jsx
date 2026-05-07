export default function CartItem({ item }) {
  return (
    <article className="card">
      <h3>{item.nombre}</h3>
      <p>Cantidad: {item.cantidad}</p>
      <p>Subtotal: Bs {item.subtotal}</p>
      <button className="button danger" type="button">
        Eliminar
      </button>
    </article>
  )
}

