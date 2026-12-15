import { useState } from "react";
import api, { mensajeError } from "../api.js";

export default function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [cargando, setCargando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");
    setCargando(true);
    try {
      if (modoRegistro) {
        await api.post("/register", form);
        setOk("Usuario registrado. Ahora inicia sesión.");
        setModoRegistro(false);
      } else {
        const { data } = await api.post("/login", form);
        onLogin(data.token, data.username);
      }
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={enviar}>
        <h1>{modoRegistro ? "Crear cuenta" : "Iniciar sesión"}</h1>
        <p className="sub">Sistema de Estudiantes - UNCP</p>

        {error && <div className="alert error">{error}</div>}
        {ok && <div className="alert ok">{ok}</div>}

        <label>Usuario</label>
        <input name="username" value={form.username} onChange={cambiar} required />

        <label>Contraseña</label>
        <input name="password" type="password" value={form.password} onChange={cambiar} required />

        <button className="btn primary full" disabled={cargando}>
          {cargando ? "Procesando..." : modoRegistro ? "Registrarse" : "Ingresar"}
        </button>

        <button
          type="button"
          className="link"
          onClick={() => { setModoRegistro(!modoRegistro); setError(""); setOk(""); }}
        >
          {modoRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
        </button>
      </form>
    </div>
  );
}
