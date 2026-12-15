import { useEffect, useState } from "react";
import api, { mensajeError } from "../api.js";

const VACIO = { codigo: "", dni: "", nombres: "", apellidos: "", correo: "", carrera: "" };

export default function Estudiantes({ onLogout }) {
  const [estudiantes, setEstudiantes] = useState([]);
  const [form, setForm] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const usuario = localStorage.getItem("username");

  const cargar = async () => {
    try {
      const { data } = await api.get("/students");
      setEstudiantes(data);
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");
    try {
      if (editandoId) {
        await api.put(`/students/${editandoId}`, form);
        setOk("Estudiante actualizado");
      } else {
        await api.post("/students", form);
        setOk("Estudiante registrado");
      }
      cancelar();
      cargar();
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  const editar = (est) => {
    const { id, ...datos } = est;
    setForm(datos);
    setEditandoId(id);
    setOk("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (est) => {
    if (!window.confirm(`¿Eliminar a ${est.nombres} ${est.apellidos}?`)) return;
    try {
      await api.delete(`/students/${est.id}`);
      setOk("Estudiante eliminado");
      cargar();
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  const cancelar = () => {
    setForm(VACIO);
    setEditandoId(null);
  };

  return (
    <div className="container">
      <header className="topbar">
        <h1>Gestión de Estudiantes</h1>
        <div className="user">
          <span>Usuario: {usuario}</span>
          <button className="btn ghost" onClick={onLogout}>Cerrar sesión</button>
        </div>
      </header>

      {error && <div className="alert error">{error}</div>}
      {ok && <div className="alert ok">{ok}</div>}

      <form className="card" onSubmit={guardar}>
        <h2>{editandoId ? "Editar estudiante" : "Registrar estudiante"}</h2>
        <div className="grid">
          <div><label>Código</label><input name="codigo" value={form.codigo} onChange={cambiar} required /></div>
          <div><label>DNI</label><input name="dni" value={form.dni} onChange={cambiar} required maxLength={8} pattern="\d{8}" title="8 dígitos" /></div>
          <div><label>Nombres</label><input name="nombres" value={form.nombres} onChange={cambiar} required /></div>
          <div><label>Apellidos</label><input name="apellidos" value={form.apellidos} onChange={cambiar} required /></div>
          <div><label>Correo electrónico</label><input name="correo" type="email" value={form.correo} onChange={cambiar} required /></div>
          <div><label>Carrera profesional</label><input name="carrera" value={form.carrera} onChange={cambiar} required /></div>
        </div>
        <div className="acciones">
          <button className="btn primary">{editandoId ? "Actualizar" : "Registrar"}</button>
          {editandoId && <button type="button" className="btn ghost" onClick={cancelar}>Cancelar</button>}
        </div>
      </form>

      <div className="card">
        <h2>Lista de estudiantes ({estudiantes.length})</h2>
        <div className="tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Código</th><th>DNI</th><th>Nombres</th><th>Apellidos</th>
                <th>Correo</th><th>Carrera</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {estudiantes.length === 0 ? (
                <tr><td colSpan="8" className="vacio">No hay estudiantes registrados</td></tr>
              ) : (
                estudiantes.map((e) => (
                  <tr key={e.id}>
                    <td>{e.id}</td><td>{e.codigo}</td><td>{e.dni}</td><td>{e.nombres}</td>
                    <td>{e.apellidos}</td><td>{e.correo}</td><td>{e.carrera}</td>
                    <td >
                      <button className="btn small edit" onClick={() => editar(e)}>Editar</button>
                      <button className="btn small danger" onClick={() => eliminar(e)}>Eliminar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
