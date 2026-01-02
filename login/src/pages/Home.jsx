import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormularioTareas } from "./formularioTareas";
import { nombreUsuario, cerrarCesion } from "../servicios/AuthService";
import { eliminarTareas } from "../servicios/tareas.Service";


export default function Home() {
    const navigate = useNavigate();
    const [tarea, setTarea] = useState([]);
    const [idUser, setIdUser] = useState(null);
    const [modal, setModal] = useState({ open: false, mode: null, tareaId: null });
    const [recargar, setRecargar] = useState(false);
    const [modoOscuro, setModoOscuro] = useState(false);

    useEffect(() => {
        const perfil = async () => {
            try {
                const respuestaBack = await fetch(`http://localhost:4000/api/perfil`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include"
                })
                if (respuestaBack.status === 401 || !respuestaBack.ok) {
                    navigate("/login");
                    return;
                }
                await respuestaBack.json();
            } catch (error) {
                console.error("Error al obtener perfil:", error);
                return error;
            }
        }
        perfil();
    }, [])
    useEffect(() => {
        const mostrarTareas = async () => {
            try {
                const respuestaBack = await fetch(`http://localhost:4000/api/tareas`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include"
                })
                const datos = await respuestaBack.json();
                // Asegurarse de que datos sea un array
                setTarea(Array.isArray(datos) ? datos : []);
            } catch (error) {
                return error;
            }
        }
        mostrarTareas();
    }, [recargar])

    useEffect(() => {
        const mostrarNombre = async () => {
            try {
                const nombre = await nombreUsuario();
                setIdUser(nombre?.userName || null);
            } catch (error) {
                console.error("Error al obtener nombre:", error);
                return error;
            }
        }
        mostrarNombre();
    }, [])

    const toggleModoNoche = () => {
        setModoOscuro(!modoOscuro);
    }

    return (
        <div className={`min-h-screen flex items-center justify-center p-6 relative transition-colors duration-300 ${modoOscuro ? 'bg-gradient-to-br from-black via-red-950/50 to-black' : 'bg-gray-100'}`}>
            <button
                className={`absolute top-6 right-6 px-4 py-2 rounded-lg transition-all shadow-lg z-10 ${modoOscuro ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}
                onClick={toggleModoNoche}
            >
                {modoOscuro ? '☀️ Modo día' : '🌑 Modo noche'}
            </button>
            <button
                className={`absolute top-6 left-6 px-4 py-2 rounded-lg transition-all shadow-lg z-10 ${modoOscuro ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}
                onClick={async () => { await cerrarCesion(); navigate('/login'); }}
            >Cerrar sesión</button>
            {idUser && (
                <button
                    className={`absolute top-6 left-52 px-4 py-2 rounded-lg transition-all shadow-lg z-10 ${modoOscuro ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}
                    onClick={() => navigate('/opciones')}
                >Opciones</button>
            )}

            <div className={`rounded-2xl shadow-xl w-full max-w-2xl p-8 transition-colors duration-300 ${modoOscuro ? 'bg-gray-900/90 backdrop-blur-xl border border-red-600/40 shadow-red-600/50' : 'bg-white shadow-blue-600/50'}`}>
                <div className={`flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b pb-6 transition-colors duration-300 ${modoOscuro ? 'border-red-600/30' : 'border-gray-200'}`}>
                    <h1 className={`font-bold text-3xl text-center md:text-left transition-colors duration-300 ${modoOscuro ? 'text-gray-100' : 'text-gray-800'}`}>
                        Lista de tareas de <span className={`${modoOscuro ? 'text-red-400' : 'text-blue-600'}`}>{idUser || 'Invitado'}</span>
                    </h1>
                    <button
                        className={`font-semibold py-2 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${modoOscuro ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                        type="button"
                        onClick={() => setModal({ open: true, mode: 'agregar', tareaId: null })}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        Agregar Tarea
                    </button>
                </div>

                <div className="flex flex-col">
                    {tarea.length === 0 ? (
                        <div className={`text-center py-10 transition-colors duration-300 ${modoOscuro ? 'text-gray-400' : 'text-gray-500'}`}>
                            <p className="text-xl">No hay tareas pendientes</p>
                            <p className="text-sm mt-2">¡Agrega una nueva tarea para comenzar!</p>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {tarea.map((tarea, index) => (
                                <li
                                    key={index}
                                    className={`border rounded-xl p-4 transition-all duration-200 flex items-center justify-between group ${modoOscuro ? 'bg-gray-800/50 hover:bg-gray-800 border-red-600/30 hover:border-red-600/50' : 'bg-gray-50 hover:bg-gray-100 border-gray-200'}`}
                                >

                                    <span className={`text-lg font-medium transition-colors duration-300 ${modoOscuro ? 'text-gray-200' : 'text-gray-700'}`}>{tarea?.titulo}</span>
                                    <button
                                        onClick={() => setModal({ open: true, mode: 'editar', tareaId: tarea })}
                                        className={`px-3 py-1 rounded text-sm font-medium transition-colors cursor-pointer ${modoOscuro ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={
                                            async () => {
                                                await eliminarTareas(tarea._id)
                                                setRecargar(!recargar)
                                            }
                                        }
                                        className={`px-3 py-1 rounded text-sm font-medium transition-colors cursor-pointer ${modoOscuro ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}`}
                                    >
                                        Eliminar
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {modal.open && (
                <FormularioTareas
                    cerrarModal={() => setModal({ open: false, mode: null, tareaId: null })}
                    recargar={recargar}
                    setRecargar={setRecargar}
                    modoOscuro={modoOscuro}
                    tareaSeleccionada={modal.tareaId}
                    mode={modal.mode}
                />
            )}
        </div>
    )
}