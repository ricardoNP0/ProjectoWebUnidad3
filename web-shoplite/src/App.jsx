import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import './App.css';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import AuthModals from './components/AuthModals.jsx';
import CartSidebar from './components/CartSidebar.jsx';
import AdminLayout from './components/AdminLayout.jsx';

import AdminCategories from './pages/AdminCategories.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminOrders from './pages/AdminOrders.jsx';
import AdminProducts from './pages/AdminProducts.jsx';
import Home from './pages/Home.jsx';
import MyOrders from './pages/MyOrders.jsx';
import ProductDetail from './pages/ProductDetail.jsx';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell bg-light min-vh-100 d-flex flex-column">
          <Navbar />
          <AuthModals />
          <CartSidebar />
          <main className="flex-grow-1">
            <Routes>
              {/* Rutas Públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              
              {/* Rutas Privadas Cliente */}
              <Route path="/mis-pedidos" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
              
              {/* Rutas Privadas Admin con Layout */}
              <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="productos" element={<AdminProducts />} />
                <Route path="categorias" element={<AdminCategories />} />
                <Route path="pedidos" element={<AdminOrders />} />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
