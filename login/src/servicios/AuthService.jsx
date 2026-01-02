export async function authService(credenciales, endpoint) {
  try {
    const res = await fetch(`http://localhost:4000/api/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(credenciales)
    });

    const data = await res.json();

    if (!res.ok) {
      if (data.errors && data.errors.length > 0) {
        return { ok: false, mensaje: data.errors[0].mensaje };
      }

      return { ok: false, mensaje: data.mensaje || data.message || "Error desconocido" };
    }

    return { ok: true, mensaje: data.mensaje || data.message || "Éxito" };

  } catch (error) {
    return { ok: false, mensaje: "Error de conexión" };
  }
}

export const agregarPerfil = async (credenciales) => {
  try {
    const respuesta = await fetch("http://localhost:4000/api/perfil", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(credenciales)

    });
    const data = await respuesta.json();
    if (respuesta.status === 401) {
      navigate("/login");
    }
    else {
      return data;
    }
  } catch (error) {
    return error;
  }
}

export const nombreUsuario = async () => {
  try {
    const respuesta = await fetch("http://localhost:4000/api/perfil", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include"
    });
    const data = await respuesta.json();
    return data;
  } catch (error) {
    return error;
  }
}
export const cerrarCesion = async () => {
    try {
        const respuesta = await fetch("http://localhost:4000/api/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        });
        const data = await respuesta.json();
        return data;
    } catch (error) {
        return error;
    }
}