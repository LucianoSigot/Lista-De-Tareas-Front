import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { authService } from "../servicios/AuthService";

export default function useLogin() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmarContraseña, setConfirmarContraseña] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const manejarCambios = async (e, endpoint) => {
    e.preventDefault();
    setCargando(true);
    setError("");

    const { ok, mensaje } = await authService(
      { email, password, confirmarContraseña },
      endpoint
    );

    if (!ok) {
      setError(mensaje);
    } else if (endpoint === "registro") {
      navigate("/Opciones");
      } else {
        navigate("/");
      }

    setCargando(false);
  };


  return {
    email,
    password,
    confirmarContraseña,
    setEmail,
    setPassword,
    setConfirmarContraseña,
    error,
    cargando,
    manejarCambios
  };
}
