import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const AuthModals = () => {
  const { 
    showLoginModal, 
    setShowLoginModal, 
    showRegisterModal, 
    setShowRegisterModal,
    login 
  } = useAuth();
  
  const navigate = useNavigate();
  const [loginEmail, setLoginEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const role = login(loginEmail);
    if (role === 'Admin') {
      navigate('/admin');
    }
  };

  const handleRegisterSubmit = (e) => {
    setSuccessMsg('Registro exitoso. Ahora puedes iniciar sesión.');
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  return (
    <>
      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold fs-4">Iniciar Sesión</h5>
                <button type="button" className="btn-close" onClick={() => setShowLoginModal(false)} aria-label="Close"></button>
              </div>
              <div className="modal-body p-4">
                {successMsg && <div className="alert alert-success">{successMsg}</div>}
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Correo Electrónico (usa 'admin' para entrar como Administrador)</label>
                    <input type="email" className="form-control form-control-lg" placeholder="ejemplo@correo.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Contraseña</label>
                    <input type="password" className="form-control form-control-lg" placeholder="••••••••" required />
                  </div>
                  <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold">Entrar</button>
                </form>
                <div className="text-center mt-3">
                  <span className="text-muted">¿No tienes cuenta? </span>
                  <button className="btn btn-link p-0 text-decoration-none fw-bold" onClick={() => { setShowLoginModal(false); setShowRegisterModal(true); }}>
                    Regístrate aquí
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold fs-4">Crear Cuenta</h5>
                <button type="button" className="btn-close" onClick={() => setShowRegisterModal(false)} aria-label="Close"></button>
              </div>
              <div className="modal-body p-4">
                <form onSubmit={handleRegisterSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Nombre</label>
                      <input type="text" className="form-control form-control-lg" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Apellido</label>
                      <input type="text" className="form-control form-control-lg" required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Correo Electrónico</label>
                    <input type="email" className="form-control form-control-lg" required />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Contraseña</label>
                    <input type="password" className="form-control form-control-lg" required />
                  </div>
                  <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold">Registrarse</button>
                </form>
                <div className="text-center mt-3">
                  <span className="text-muted">¿Ya tienes cuenta? </span>
                  <button className="btn btn-link p-0 text-decoration-none fw-bold" onClick={() => { setShowRegisterModal(false); setShowLoginModal(true); }}>
                    Inicia Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AuthModals;
