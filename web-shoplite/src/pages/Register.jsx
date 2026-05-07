export default function Register() {
  return (
    <section className="card">
      <h1>Registro</h1>
      <form className="form">
        <input className="input" placeholder="Nombre" />
        <input className="input" placeholder="Apellido" />
        <input className="input" placeholder="Email" type="email" />
        <input className="input" placeholder="Contrasena" type="password" />
        <button className="button" type="button">
          Registrar
        </button>
      </form>
    </section>
  )
}

