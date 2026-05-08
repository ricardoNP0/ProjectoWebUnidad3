export default function Register() {
  return (
    <section className="card">
      <h1>Registro</h1>
      <form className="form">
        <input className="input" placeholder="Nombre" />
        <input className="input" placeholder="Apellido" />
        <input className="input" placeholder="Email" type="text" inputMode="email" />
        <input className="input" placeholder="Contraseña" type="password" />
        <button className="button" type="button">
          Registrar
        </button>
      </form>
    </section>
  )
}
