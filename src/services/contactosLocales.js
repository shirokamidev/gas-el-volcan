import { leerArreglo, guardarArreglo } from './almacenamientoDatos'
import { validarFormularioContacto, validarCodigoContacto } from '../utils/validacionesContacto'

const CLAVE_CONTACTOS = 'contactosVolcan'
const CARACTERES_CODIGO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

// Recupera las consultas registradas en este navegador
export function listarContactos() {
    return leerArreglo(CLAVE_CONTACTOS, [])
}

// Registra una consulta con un código de seguimiento único
export function crearContacto(datos) {
    if (Object.values(validarFormularioContacto(datos)).some(Boolean)) {
        throw new Error('Revisa los campos marcados antes de enviar.')
    }
    const contactos = listarContactos()
    let codigo = ''
    do {
        const numeros = crypto.getRandomValues(new Uint8Array(20))
        codigo = Array.from(numeros, numero => CARACTERES_CODIGO[numero % CARACTERES_CODIGO.length]).join('')
    } while (contactos.some(contacto => contacto.codigo === codigo))
    const id = Math.max(0, ...contactos.map(contacto => contacto.id)) + 1
    const contacto = { ...datos, id, codigo, fecha: new Date().toISOString(), estado: 'Pendiente', respuesta: '', fechaRespuesta: '' }
    if (!guardarArreglo(CLAVE_CONTACTOS, [...contactos, contacto])) throw new Error('No se pudo guardar la consulta.')
    return { codigo }
}

// Recupera una consulta por su código de seguimiento
export function consultarContacto(codigo) {
    if (validarCodigoContacto(codigo)) throw new Error('Ingresa el código privado completo y válido.')
    const contacto = listarContactos().find(item => item.codigo === codigo.trim().toUpperCase())
    if (!contacto) {
        const error = new Error('No se encontró una consulta con ese código.')
        error.estado = 404
        throw error
    }
    return contacto
}

export function detalleContacto(id) {
    const contacto = listarContactos().find(item => item.id === id)
    if (!contacto) throw new Error('No se encontró la consulta.')
    return contacto
}

// Conserva la respuesta administrativa sin enviar correos externos
export function responderContacto(id, mensaje) {
    const contacto = detalleContacto(id)
    if (contacto.estado !== 'Pendiente' || !mensaje.trim() || mensaje.trim().length > 2000) throw new Error('No se puede registrar esta respuesta.')
    const actualizado = { ...contacto, estado: 'Respondido', respuesta: mensaje.trim(), fechaRespuesta: new Date().toISOString() }
    const contactos = listarContactos().map(item => {
        if (item.id === id) return actualizado
        return item
    })
    if (!guardarArreglo(CLAVE_CONTACTOS, contactos)) throw new Error('No se pudo guardar la respuesta.')
    return actualizado
}
