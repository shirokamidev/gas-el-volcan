// Mantiene en memoria los datos recibidos de la API REST
let datos = {}

// Actualiza los datos con la respuesta del backend
export function establecerDatos(nuevos) {
    datos = nuevos
}

export { datos as default }
