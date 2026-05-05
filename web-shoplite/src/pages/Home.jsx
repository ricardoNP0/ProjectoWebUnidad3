import ProductCard from '../components/ProductCard.jsx'

const demoProducts = [
  { id: 1, nombre: 'Mouse Gamer RGB', categoria: 'Gaming', precio: 120 },
  { id: 2, nombre: 'Teclado Mecanico', categoria: 'Tecnologia', precio: 250 },
  { id: 3, nombre: 'Audifonos Bluetooth', categoria: 'Tecnologia', precio: 180 },
]

export default function Home() {
  return (
    <>
      <div className="toolbar">
        <div>
          <h1>Catalogo ShopLite</h1>
          <p className="muted">Pantalla base para conectar con GET /api/productos.</p>
        </div>
        <input className="input" placeholder="Buscar producto" />
      </div>
      <section className="grid">
        {demoProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  )
}

