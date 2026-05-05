import CartItem from '../components/CartItem.jsx'

const demoItems = [{ id: 1, nombre: 'Mouse Gamer RGB', cantidad: 1, subtotal: 120 }]

export default function Cart() {
  return (
    <>
      <h1>Carrito</h1>
      <section className="grid">
        {demoItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </section>
      <section className="card" style={{ marginTop: 16 }}>
        <h2>Confirmar pedido</h2>
        <form className="form">
          <input className="input" placeholder="Direccion de envio" />
          <input className="input" placeholder="Telefono de contacto" />
          <button className="button" type="button">
            Crear pedido
          </button>
        </form>
      </section>
    </>
  )
}

