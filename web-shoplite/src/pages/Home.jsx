import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import { catalogHeroImage } from '../data/productImages.js';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const busqueda = (searchParams.get('q') || '').trim().toLowerCase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/productos').catch(() => ({ data: [] })),
          api.get('/categorias').catch(() => ({ data: [] }))
        ]);
        setProductos(prodRes.data);
        setCategorias(catRes.data);
      } catch {
        setError('Error al cargar datos del catálogo');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const productosFiltrados = productos.filter((producto) => {
    const categoriaProducto = producto.categoriaId?.toString();
    const coincideCategoria = categoriaActiva === 'todos' || categoriaProducto === categoriaActiva;
    const texto = `${producto.nombre || ''} ${producto.descripcion || ''} ${producto.categoria || ''}`.toLowerCase();
    const coincideBusqueda = !busqueda || texto.includes(busqueda);
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <div className="shop-home">
      <section className="shop-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 12, 18, 0.9), rgba(8, 12, 18, 0.58), rgba(8, 12, 18, 0.22)), url(${catalogHeroImage})` }}>
        <div className="shop-hero-inner">
          <div className="shop-hero-content">
            <span className="shop-eyebrow">Catálogo ShopLite</span>
            <h1>Compra rápida para tecnología, gaming y accesorios</h1>
            <p>Un catálogo listo para probar el flujo completo: búsqueda, carrito, pedidos, direcciones guardadas y administración.</p>
            <div className="shop-hero-actions">
              <a href="#catalogo" className="btn btn-light fw-bold px-4">Ver productos</a>
              <a href="/mis-pedidos" className="btn btn-outline-light fw-bold px-4">Mis pedidos</a>
            </div>
          </div>
          <div className="shop-hero-proof" aria-label="Resumen de ShopLite">
            <div>
              <strong>{productos.length || 20}</strong>
              <span>productos activos</span>
            </div>
            <div>
              <strong>24h</strong>
              <span>coordinación por WhatsApp</span>
            </div>
            <div>
              <strong>7</strong>
              <span>categorías para filtrar</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalogo" className="shop-catalog-section">
        <div className="container-fluid px-4 px-xl-5">
          <div className="shop-section-header">
            <div>
              <span className="shop-eyebrow text-dark">Productos destacados</span>
              <h2>Catálogo</h2>
            </div>
            <p>{productosFiltrados.length} producto{productosFiltrados.length === 1 ? '' : 's'} disponible{productosFiltrados.length === 1 ? '' : 's'}</p>
          </div>

          <div className="shop-category-bar">
            <button
              type="button"
              className={`shop-category-pill ${categoriaActiva === 'todos' ? 'active' : ''}`}
              onClick={() => setCategoriaActiva('todos')}
            >
              Todos
            </button>
            {categorias.map(cat => (
              <button
                type="button"
                key={cat.id || cat.idCategoria}
                className={`shop-category-pill ${categoriaActiva === String(cat.id || cat.idCategoria) ? 'active' : ''}`}
                onClick={() => setCategoriaActiva(String(cat.id || cat.idCategoria))}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          {busqueda && (
            <div className="alert alert-light border d-flex justify-content-between align-items-center mt-3" role="status">
              <span>Resultado de búsqueda para <strong>{searchParams.get('q')}</strong></span>
              <a className="btn btn-sm btn-outline-dark" href="/">Limpiar</a>
            </div>
          )}

          {loading ? (
            <div className="d-flex flex-column justify-content-center align-items-center py-5 min-vh-50">
              <div className="spinner-border text-dark" style={{width: '3rem', height: '3rem'}} role="status"></div>
              <p className="mt-3 text-muted fw-bold">Cargando catálogo...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger text-center">{error}</div>
          ) : productosFiltrados.length === 0 ? (
            <div className="shop-empty-state">
              <h3>No encontramos productos</h3>
              <p>Prueba con otra búsqueda o cambia de categoría.</p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
              {productosFiltrados.map(prod => (
                <div className="col" key={prod.id || prod.idProducto}>
                  <ProductCard producto={prod} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
