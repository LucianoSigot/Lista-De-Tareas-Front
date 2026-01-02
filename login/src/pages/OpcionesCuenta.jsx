import { useNavigate } from "react-router-dom";
import { agregarPerfil, nombreUsuario } from "../servicios/AuthService";
import { useState, useEffect } from "react";

export const OpcionesCuenta = () => {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [nombreExistente, setNombreExistente] = useState(null);
    const [telefonoExistente, setTelefonoExistente] = useState(null);

    // Cargar el nombre existente al montar el componente
    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const datos = await nombreUsuario();
                if (datos?.userName) {
                    setNombreExistente(datos.userName);
                    setNombre(datos.userName);
                }
                if (datos?.telefono) {
                    setTelefonoExistente(datos.telefono);
                    setTelefono(datos.telefono);
                }
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        };
        cargarDatos();
    }, []);

    const manejarCambios = async (e) => {
        try {
            e.preventDefault();

            // Validación: solo obligatorio si NO hay nombre existente
            if (!nombreExistente && (!nombre || nombre.trim().length < 3)) {
                alert("El nombre es obligatorio y debe tener al menos 3 caracteres");
                return;
            }

            // Si hay nombre existente pero el campo está vacío, usar el existente
            const nombreFinal = nombre.trim() || nombreExistente;
            const telefonoFinal = telefono.trim() || telefonoExistente || "";

            const respuesta = await agregarPerfil({ userName: nombreFinal, telefono: telefonoFinal });

            // Verificar si hay errores
            if (respuesta.errors || respuesta.message) {
                const errorMsg = respuesta.errors
                    ? respuesta.errors[0].mensaje
                    : respuesta.message;
                alert(errorMsg);
                return;
            }

            // Si llegamos aquí, fue exitoso
            navigate("/");
        } catch (error) {
            console.error("Error:", error);
            alert("Error al actualizar el perfil");
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-6 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-96 h-96 bg-red-600/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
                <div className="absolute w-96 h-96 bg-red-600/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Glowing card container */}
                <div className="relative">
                    {/* Outer glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 via-red-500/20 to-red-600/20 rounded-2xl blur-xl"></div>

                    {/* Main card */}
                    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-red-600/30 rounded-2xl shadow-2xl backdrop-blur-sm">
                        <form onSubmit={manejarCambios} className="p-8 space-y-6">
                            {/* Header */}
                            <div className="text-center space-y-2 mb-8">
                                <div className="inline-block p-3 bg-red-600/10 rounded-full mb-4">
                                    <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 via-red-600 to-red-500 bg-clip-text text-transparent">
                                    {nombreExistente ? "Editar Perfil" : "Bienvenido"}
                                </h1>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {nombreExistente
                                        ? "Actualiza tu información personal"
                                        : "Completa tu perfil para acceder a tu lista de tareas personalizada"}
                                </p>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent"></div>

                            {/* Form fields */}
                            <div className="space-y-5">
                                {/* Nombre field */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-300 tracking-wide">
                                        Nombre de Usuario
                                        {nombreExistente && <span className="text-gray-500 text-xs ml-2">(dejar vacío para mantener "{nombreExistente}")</span>}
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <input
                                            type="text"
                                            placeholder={nombreExistente || "Ingresa tu nombre"}
                                            className="relative w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                            value={nombre}
                                            onChange={(e) => setNombre(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Telefono field */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-300 tracking-wide">
                                        Número de Teléfono
                                        <span className="text-gray-500 text-xs ml-2">(opcional)</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <input
                                            type="text"
                                            placeholder={telefonoExistente || "Ingresa tu telefono"}
                                            className="relative w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                            value={telefono}
                                            onChange={(e) => setTelefono(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                className="w-full relative group overflow-hidden bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-6 rounded-lg shadow-lg shadow-red-600/50 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl hover:shadow-red-600/60 mt-8"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {nombreExistente ? "Actualizar" : "Continuar"}
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                                {/* Shimmer effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                </div>
                            </button>
                        </form>

                        {/* Bottom decorative line */}
                        <div className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
                    </div>
                </div>

                {/* Info text */}
                <p className="text-center text-gray-500 text-xs mt-6">
                    Tus datos están seguros y encriptados
                </p>
            </div>
        </div>
    )
}