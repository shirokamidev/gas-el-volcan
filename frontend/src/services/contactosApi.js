import { solicitar } from './api'

// Registra una consulta desde la tienda.
export function crearContacto(datos) {
    return solicitar('/contactos', 'POST', datos)
}

// Consulta una respuesta mediante el código privado.
export function consultarContacto(codigo) {
    return solicitar('/contactos/seguimiento', 'POST', { codigo })
}

// Recupera los mensajes de la administración.
export function listarContactos() {
    return solicitar('/contactos')
}

// Recupera el detalle de un mensaje.
export function detalleContacto(id) {
    return solicitar(`/contactos/${id}`)
}

// Registra la respuesta administrativa.
export function responderContacto(id, mensaje) {
    return solicitar(`/contactos/${id}/respuesta`, 'POST', { mensaje })
}
