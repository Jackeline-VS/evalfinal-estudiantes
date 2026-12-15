import { useState } from "react";
import Login from "./pages/Login.jsx";
import Estudiantes from "./pages/Estudiantes.jsx";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const onLogin = (token, username) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    setToken(token);
  };

  const onLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken(null);
  };

  return token ? <Estudiantes onLogout={onLogout} /> : <Login onLogin={onLogin} />;
}
