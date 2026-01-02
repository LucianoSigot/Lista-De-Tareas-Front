import { useNavigate } from "react-router-dom";
import useLogin from "../hooks/useLogin";

export function RegistroForm() {
  const navigate = useNavigate();
  const {
    email,
    password,
    confirmarContraseña,
    setEmail,
    setPassword,
    setConfirmarContraseña,
    error,
    cargando,
    manejarCambios
  } = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-950/50 to-black">
      <form onSubmit={(e) => manejarCambios(e, "registro")}
        className="flex-col flex shadow-2xl shadow-red-600/50 rounded-2xl p-10 w-full gap-5 max-w-md bg-gray-900/90 backdrop-blur-xl border border-red-600/40"
      >
        <h1 className="text-4xl text-center font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Registro</h1>

        <label className="flex flex-col font-medium text-gray-300">
          Email:
          <input
            type="email"
            placeholder="Ingrese su Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-800/50 border-red-600/40 text-white rounded-lg border px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-600/50 placeholder-gray-500"
          />
        </label>

        <label className="flex flex-col font-medium text-gray-300">
          Contraseña:
          <input
            type="password"
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-800/50 border-red-600/40 text-white rounded-lg border px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-600/50 placeholder-gray-500"
          />
        </label>

        <label className="flex flex-col font-medium text-gray-300">
          Confirme su contraseña:
          <input
            type="password"
            placeholder="Confirme su contraseña"
            value={confirmarContraseña}
            onChange={(e) => setConfirmarContraseña(e.target.value)}
            className="bg-gray-800/50 border-red-600/40 text-white rounded-lg border px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-600/50 placeholder-gray-500"
          />
        </label>

        {error && (
          <p className="text-center text-red-400 font-semibold">{error}</p>
        )}

        <div className="items-center gap-2 text-sm flex justify-center text-gray-400">
          <span>¿Ya tienes cuenta?</span>
          <span
            className="text-red-400 font-semibold hover:text-red-300 hover:underline cursor-pointer transition-colors"
            onClick={() => navigate("/Login")}
          >
            Logeate
          </span>
        </div>

        <button
          className="bg-gradient-to-r from-red-600 via-red-700 to-red-900 hover:from-red-700 hover:via-red-800 hover:to-red-950 text-white rounded-lg px-2 py-3 font-semibold transition-all transform hover:scale-[1.02] shadow-lg shadow-red-600/50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={cargando}
        >
          {cargando ? "Cargando..." : "Registrarse"}
        </button>
      </form>
    </div>
  );
}
