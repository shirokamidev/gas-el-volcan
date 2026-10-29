// Validaciones de los formularios de contacto
import { validarRequerido } from './validacionesCampos'
import { validarNombrePersona, validarCorreoPermitido, validarTelefonoPersona } from './validacionesPersonales'

// Comprueba que se seleccione un asunto disponible
export function validarAsuntoContacto(asunto) {
    const asuntosPermitidos = ['consulta', 'pedido', 'reclamo', 'felicitacion']
    if (!asunto) return 'Debes seleccionar el asunto de tu mensaje.'
    if (!asuntosPermitidos.includes(asunto)) return 'El asunto seleccionado no está disponible.'
    return ''
}

// Verifica que el mensaje sea obligatorio y no supere el máximo permitido
export function validarMensajeContacto(mensaje) {
    if (!validarRequerido(mensaje)) return 'El mensaje es obligatorio.'
    if (String(mensaje).trim().length > 500) return 'El mensaje no puede superar los 500 caracteres.'
    return ''
}

// Agrupa los errores de los campos del formulario de contacto
export function validarFormularioContacto(datos) {
    let errorTelefono = validarTelefonoPersona(datos.telefono)

    if (!validarRequerido(datos.telefono)) {
        errorTelefono = 'El teléfono es obligatorio.'
    }

    return {
        nombre: validarNombrePersona(datos.nombre),
        correo: validarCorreoPermitido(datos.correo),
        telefono: errorTelefono,
        asunto: validarAsuntoContacto(datos.asunto),
        mensaje: validarMensajeContacto(datos.mensaje)
    }
}

// Comprueba que el código privado de seguimiento esté completo
export function validarCodigoContacto(codigo) {
    if (!validarRequerido(codigo)) {
        return 'El código privado es obligatorio.'
    }

    const formatoCodigo = /^[A-HJ-NP-Z2-9]{20}$/i
    if (!formatoCodigo.test(codigo.trim())) {
        return 'Ingresa el código privado completo y válido.'
    }

    return ''
}
