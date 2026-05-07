import React, { useEffect, useState } from 'react';
import api from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';

const Home = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/productos').catch(() => ({ data: [] })),
          api.get('/categorias').catch(() => ({ data: [] }))
        ]);
        setProductos(prodRes.data);
        setCategorias(catRes.data);
      } catch (error) {
        setError('Error al cargar datos del catálogo');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container-fluid p-0">
      {/* Hero Section - Carousel */}
      <div id="homeCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://picsum.photos/1920/600?random=1" className="d-block w-100 object-fit-cover" style={{height: '60vh'}} alt="Banner 1" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
              <h2 className="fw-bold text-white">Nueva Colección</h2>
              <p className="fs-5 text-white">Descubre los mejores productos al mejor precio.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="https://picsum.photos/1920/600?random=2" className="d-block w-100 object-fit-cover" style={{height: '60vh'}} alt="Banner 2" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
              <h2 className="fw-bold text-white">Tecnología de Punta</h2>
              <p className="fs-5 text-white">Equípate con lo último en el mercado.</p>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      <div className="container-fluid px-4 pb-5">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold mb-3 border-bottom pb-2">Departamentos</h5>
            <div className="list-group shadow-sm">
              {categorias.length === 0 && <p className="text-muted small p-3">Sin categorías.</p>}
              {categorias.map(cat => (
                <a key={cat.id || cat.idCategoria} href="#" className="list-group-item list-group-item-action border-0 mb-1 rounded">
                  {cat.nombre}
                </a>
              ))}
            </div>
          </div>

          {/* Grid de Productos */}
          <div className="col-md-10">
            {loading ? (
              <div className="d-flex flex-column justify-content-center align-items-center py-5 min-vh-50">
                <div className="spinner-border text-dark" style={{width: '3rem', height: '3rem'}} role="status"></div>
                <p className="mt-3 text-muted fw-bold">Cargando catálogo...</p>
              </div>
            ) : error ? (
              <div className="alert alert-danger text-center">{error}</div>
            ) : (
              <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
                {productos.map(prod => (
                  <div className="col" key={prod.id || prod.idProducto}>
                    <ProductCard producto={prod} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
