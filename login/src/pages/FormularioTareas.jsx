import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { crearTareas, editarTareas } from "../servicios/tareas.Service";


export const FormularioTareas = ({ cerrarModal, recargar, setRecargar, modoOscuro, tareaSeleccionada, mode }) => {
    const navigate = useNavigate();
    const [tarea, setTarea] = useState(tareaSeleccionada || { titulo: "", descripcion: "", estado: "pendiente", fechaDeEntrega: "" });

    const manejarCambios = async (e) => {
        try {
            e.preventDefault();
            if (mode === "agregar") {
                await crearTareas(tarea);
            } else if (mode === "editar") {
               const respuesta = await editarTareas(tarea);
                console.log(respuesta);
            }
            cerrarModal();
            setRecargar(!recargar)
        } catch (error) {
            return error;
        }
    }
    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={cerrarModal}
        >
            <div
                className={`p-6 rounded-lg shadow-lg max-w-md w-full transition-colors duration-300 ${modoOscuro ? 'bg-gray-900 border border-red-600/40' : 'bg-white'}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className={`flex justify-between items-center mb-4 ${modoOscuro ? 'text-white' : 'text-gray-800'}`}>
                    <h1 className="text-2xl font-bold">
                        {mode === "agregar" ? "Crear Tarea" : "Editar Tarea"}
                    </h1>
                    <button onClick={cerrarModal} type="button" className="text-2xl hover:opacity-70 transition-opacity">❌</button>
                </div>
                <form onSubmit={manejarCambios} className="space-y-4">
                    <label className={`flex flex-col gap-2 ${modoOscuro ? 'text-gray-300' : 'text-gray-700'}`}>
                        {mode === "agregar" ? "Titulo:" : "Titulo de la tarea:"}
                        <input
                            type="text"
                            placeholder="Escribe el título de tu tarea"
                            className={`border rounded p-2 transition-colors duration-300 ${modoOscuro ? 'bg-gray-800 border-red-600/40 text-white placeholder-gray-500' : 'bg-white border-gray-400 text-black'}`}
                            value={tarea.titulo}
                            onChange={(e) => setTarea({ ...tarea, titulo: e.target.value })}
                        />
                    </label>
                    <label className={`flex flex-col gap-2 ${modoOscuro ? 'text-gray-300' : 'text-gray-700'}`}>
                        Descripcion:
                        <input
                            type="text"
                            placeholder="Describe tu tarea"
                            className={`border rounded p-2 transition-colors duration-300 ${modoOscuro ? 'bg-gray-800 border-red-600/40 text-white placeholder-gray-500' : 'bg-white border-gray-400 text-black'}`}
                            value={tarea.descripcion}
                            onChange={(e) => setTarea({ ...tarea, descripcion: e.target.value })}
                        />
                    </label>
                    <label className={`flex flex-col gap-2 ${modoOscuro ? 'text-gray-300' : 'text-gray-700'}`}>
                        Fecha de entrega:
                        <input
                            type="date"
                            className={`border rounded p-2 transition-colors duration-300 ${modoOscuro ? 'bg-gray-800 border-red-600/40 text-white' : 'bg-white border-gray-400 text-black'}`}
                            value={tarea.fechaDeEntrega}
                            onChange={(e) => setTarea({ ...tarea, fechaDeEntrega: e.target.value })}
                        />
                    </label>
                    <button
                        type="submit"
                        className={`w-full text-white p-3 rounded mt-4 font-semibold transition-all duration-300 ${modoOscuro ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
                        {mode === "agregar" ? "Agregar Tarea" : "Editar Tarea"}
                    </button>
                </form>
            </div>
        </div>
    )
}