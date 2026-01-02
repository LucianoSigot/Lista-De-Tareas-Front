export const crearTareas = async(tareas) => {
    try{
        const respuestaBack = await fetch("http://localhost:4000/api/tareas",{
        method: "POST",
        headers:{
            "Content-Type": "application/json",
            
        },
        credentials: "include",
        body: JSON.stringify(tareas)
    });
        const datos = await respuestaBack.json();
        return datos;
    }catch(error){
        return error;
    }
} 
export const editarTareas = async (tarea) =>{
    try{
        const respuestaBack = await fetch(`http://localhost:4000/api/tareas/${tarea._id}`,{
            method : "PUT",
            headers:{
                "Content-type": "application/json",
                
            },
            credentials: "include",
            body: JSON.stringify(tarea)
        });
        const datos = await respuestaBack.json();
        console.log(datos);
        return datos;
    }catch(error){
        return error;
    } 
}

export const eliminarTareas = async(tarea) =>{
    try{
         await fetch (`http://localhost:4000/api/tareas/${tarea}`,{
            method: "DELETE",
            headers:{
                "Content-Type": "application/json",
                
            },
            credentials: "include",
         })
    }catch(error){
        return error;
    }
}