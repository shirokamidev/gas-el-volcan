import { registrarFallo } from './estadoServicios'

// URL de entrada de las peticiones REST a través del Gateway.
const API = import.meta.env.VITE_API_URL

// Realiza la petición HTTP y verifica la respuesta de la API
export async function solicitar(ruta, metodo = 'GET', datos) {
    // El navegador envía la cookie HttpOnly sin exponer su valor al código
    const opciones = {
        method: metodo,
        credentials: 'include',
        headers: {}
    }

    // Recupera únicamente el identificador del carrito desde el navegador
    if (ruta === '/carritos') {
        const identificadorCarrito = localStorage.getItem('volcan_carrito')

        if (identificadorCarrito) {
            opciones.headers['X-Carrito-Id'] = identificadorCarrito
        }
    }

    if (datos instanceof FormData) {
        opciones.body = datos
    } else if (datos !== undefined) {
        opciones.headers['Content-Type'] = 'application/json'
        opciones.body = JSON.stringify(datos)
    }

    let respuesta

    try {
        respuesta = await fetch(`${API}${ruta}`, opciones)
    } catch (error) {
        const errorConexion = new Error('No se pudo conectar con el backend.')
        errorConexion.ruta = ruta
        if (metodo === 'GET') {
            registrarFallo(ruta, errorConexion)
        }
        throw errorConexion
    }

    if (!respuesta.ok) {
        let mensaje = `No se pudo completar la operación (${respuesta.status}).`

        if (respuesta.status < 500) {
            try {
                const datosError = await respuesta.json()

                if (datosError.mensajeRespuesta) {
                    mensaje = datosError.mensajeRespuesta
                }
            } catch (error) {
                // Una respuesta sin cuerpo conserva el mensaje HTTP.
            }
        }

        const error = new Error(mensaje)
        error.estado = respuesta.status
        error.ruta = ruta
        if (metodo === 'GET' && respuesta.status >= 500) {
            registrarFallo(ruta, error)
        }
        throw error
    }

    if (ruta === '/carritos') {
        const identificadorRecibido = respuesta.headers.get('X-Carrito-Id')
        if (identificadorRecibido) {
            // Los productos y cantidades permanecen en la base de datos
            localStorage.setItem('volcan_carrito', identificadorRecibido)
        }
    }

    if (respuesta.status === 204 || respuesta.headers.get('content-length') === '0') {
        const rutasListado = ['/productos', '/categorias', '/ofertas', '/accesos/usuarios', '/pedidos', '/contactos', '/pagos/metodos', '/carritos']
        if (metodo === 'GET' && rutasListado.includes(ruta)) {
            return []
        }
        return null
    }

    try {
        return await respuesta.json()
    } catch (error) {
        const errorRespuesta = new Error('El backend no devolvió una respuesta válida.')
        errorRespuesta.ruta = ruta
        if (metodo === 'GET') {
            registrarFallo(ruta, errorRespuesta)
        }
        throw errorRespuesta
    }
}
