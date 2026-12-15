import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080" });

// Envía el token JWT guardado en LocalStorage en cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el token expiró o es inválido, cierra sesión
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || "";
    if (err.response?.status === 401 && !url.includes("/login")) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      window.location.reload();
    }
    return Promise.reject(err);
  }
);

export const mensajeError = (err) =>
  err.response?.data?.error || err.response?.data?.message || "No se pudo conectar con el servidor";

export default api;
