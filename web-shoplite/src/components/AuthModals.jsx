import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth.js';

const AuthModals = () => {
  const {
    showLoginModal,
    setShowLoginModal,
    showRegisterModal,
    setShowRegisterModal,
    login,
    register
  } = useAuth();

  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  });
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    try {
      const role = await login(loginData);
      if (role === 'Admin') {
        navigate('/admin');
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'No se pudo iniciar sesión');
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    try {
      await register(registerData);
      setSuccessMsg('Registro exitoso. Ahora puedes iniciar sesión.');
      setShowRegisterModal(false);
      setShowLoginModal(true);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'No se pudo registrar el usuario');
    }
  };

  return (
    <>
      {showLoginModal && (
        <div className="modal fade show d-block shop-modal-backdrop" tabIndex="-1" role="dialog" aria-modal="true">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold fs-4">Iniciar sesión</h5>
                <button type="button" className="btn-close" onClick={() => setShowLoginModal(false)} aria-label="Cerrar"></button>
              </div>
              <div className="modal-body p-4">
                {successMsg && <div className="alert alert-success">{successMsg}</div>}
                {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Correo electrónico</label>
                    <input
                      type="text"
                      inputMode="email"
                      className="form-control form-control-lg"
                      placeholder="admin@shoplite.com"
                      value={loginData.email}
                      onChange={(event) => setLoginData({ ...loginData, email: event.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Contraseña</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Admin123*"
                      value={loginData.password}
                      onChange={(event) => setLoginData({ ...loginData, password: event.target.value })}
                      required
                    />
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

      {showRegisterModal && (
        <div className="modal fade show d-block shop-modal-backdrop" tabIndex="-1" role="dialog" aria-modal="true">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold fs-4">Crear cuenta</h5>
                <button type="button" className="btn-close" onClick={() => setShowRegisterModal(false)} aria-label="Cerrar"></button>
              </div>
              <div className="modal-body p-4">
                {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
                <form onSubmit={handleRegisterSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Nombre</label>
                      <input type="text" className="form-control form-control-lg" value={registerData.nombre} onChange={(event) => setRegisterData({ ...registerData, nombre: event.target.value })} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Apellido</label>
                      <input type="text" className="form-control form-control-lg" value={registerData.apellido} onChange={(event) => setRegisterData({ ...registerData, apellido: event.target.value })} required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Correo electrónico</label>
                    <input type="text" inputMode="email" className="form-control form-control-lg" value={registerData.email} onChange={(event) => setRegisterData({ ...registerData, email: event.target.value })} required />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Contraseña</label>
                    <input type="password" className="form-control form-control-lg" value={registerData.password} onChange={(event) => setRegisterData({ ...registerData, password: event.target.value })} required minLength="6" />
                  </div>
                  <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold">Registrarse</button>
                </form>
                <div className="text-center mt-3">
                  <span className="text-muted">¿Ya tienes cuenta? </span>
                  <button className="btn btn-link p-0 text-decoration-none fw-bold" onClick={() => { setShowRegisterModal(false); setShowLoginModal(true); }}>
                    Inicia sesión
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
