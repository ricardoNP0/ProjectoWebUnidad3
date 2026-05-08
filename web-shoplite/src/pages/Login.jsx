import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth.js'

export default function Login() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    await auth.login({
      email: formData.get('email'),
      password: formData.get('password'),
    })
    navigate('/')
  }

  return (
    <section className="card">
      <h1>Iniciar sesión</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input className="input" name="email" placeholder="Email" type="text" inputMode="email" />
        <input className="input" name="password" placeholder="Contraseña" type="password" />
        <button className="button" type="submit">
          Entrar
        </button>
      </form>
    </section>
  )
}
