import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    auth.login({ token: 'token-demo', rol: 'Cliente' })
    navigate('/')
  }

  return (
    <section className="card">
      <h1>Iniciar sesion</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input className="input" placeholder="Email" type="email" />
        <input className="input" placeholder="Contrasena" type="password" />
        <button className="button" type="submit">
          Entrar
        </button>
      </form>
    </section>
  )
}

