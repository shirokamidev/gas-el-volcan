import { validarNombrePersona, validarTelefonoPersona } from './validacionesPersonales'
import { diccionarioComunas, regionesVolcan } from '../services/sucursalesApi'

// Validaciones de entrega para confirmar la compra
export function validarCheckout(datos, aceptado) {
    const errores = {
        nombre: validarNombrePersona(datos.nombre),
        telefono: '',
        region: '',
        comuna: '',
        direccion: '',
        referencia: '',
        aceptado: ''
    }

    if (!String(datos.telefono).trim()) {
        errores.telefono = 'El teléfono es obligatorio.'
    } else {
        errores.telefono = validarTelefonoPersona(datos.telefono)
    }
    if (!regionesVolcan.some(region => region.valor === datos.region)) {
        errores.region = 'Debe seleccionar una región.'
    }
    const comunas = diccionarioComunas[datos.region] || []
    if (!comunas.some(comuna => comuna.valor === datos.comuna)) {
        errores.comuna = 'Debe seleccionar una comuna.'
    }
    if (!String(datos.direccion).replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').trim()) {
        errores.direccion = 'La dirección es obligatoria.'
    }
    if (String(datos.referencia || '').length > 100) {
        errores.referencia = 'La referencia no puede superar los 100 caracteres.'
    }
    if (!aceptado) {
        errores.aceptado = 'Debe aceptar los términos y condiciones.'
    }

    return errores
}
