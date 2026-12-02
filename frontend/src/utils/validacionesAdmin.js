import { validarRutRegistro } from './validacionesAutenticacion'
import { validarNombrePersona, validarApellidoPersona, validarCorreoPermitido, validarTelefonoPersona } from './validacionesPersonales'
import { diccionarioComunas, regionesVolcan } from '../services/sucursalesApi'
import categoriasData from '../services/categoriasApi'

// Las altas y modificaciones utilizan el mismo conjunto de requisitos
export function validarProductoAdmin(datos) {
    const errores = {}
    const textos = {
        codigo: 'El código es obligatorio.',
        nombre: 'El nombre del producto es obligatorio.',
        categoria: 'Debe seleccionar una categoría.',
    }

    Object.keys(textos).forEach(campo => {
        if (!String(datos[campo] || '').trim()) {
            errores[campo] = textos[campo]
        }
    })

    if (String(datos.codigo || '').trim().length > 40) {
        errores.codigo = 'El código no puede superar los 40 caracteres.'
    }
    if (String(datos.nombre || '').trim() && String(datos.nombre).trim().length < 2) {
        errores.nombre = 'El nombre del producto debe tener al menos 2 caracteres.'
    }

    const categoriasPermitidas = categoriasData.map(item => item.valor)
    if (datos.categoria && !categoriasPermitidas.includes(datos.categoria)) {
        errores.categoria = 'Debe seleccionar una categoría válida.'
    }

    const camposNumericos = [
        { nombre: 'precioResidencial', etiqueta: 'El precio residencial' },
        { nombre: 'precioComercial', etiqueta: 'El precio comercial' },
        { nombre: 'stock', etiqueta: 'El stock', opcional: true },
        { nombre: 'stockCritico', etiqueta: 'El stock crítico', opcional: true }
    ]
    camposNumericos.forEach(campo => {
        let valor = ''
        if (datos[campo.nombre] !== undefined && datos[campo.nombre] !== null) {
            valor = String(datos[campo.nombre]).trim()
        }
        if (!valor && !campo.opcional) {
            errores[campo.nombre] = `${campo.etiqueta} es obligatorio.`
        } else if (valor) {
            if (valor.startsWith('-')) {
                errores[campo.nombre] = `${campo.etiqueta} no puede ser negativo.`
            } else if (!/^\d+$/.test(valor)) {
                errores[campo.nombre] = `${campo.etiqueta} debe contener solo números enteros, sin letras ni decimales.`
            } else if (Number(valor) === 0 && (campo.nombre === 'precioResidencial' || campo.nombre === 'precioComercial')) {
                errores[campo.nombre] = `${campo.etiqueta} debe ser mayor que cero.`
            } else if (!Number.isSafeInteger(Number(valor)) || Number(valor) > 2147483647) {
                errores[campo.nombre] = `${campo.etiqueta} supera el valor máximo permitido.`
            }
        }
    })

    if (String(datos.descripcion || '').trim().length > 500) {
        errores.descripcion = 'Máximo 500 caracteres permitidos.'
    }
    if (String(datos.nombre || '').trim().length > 100) {
        errores.nombre = 'El nombre debe tener máximo 100 caracteres.'
    }
    return errores
}

export function validarUsuarioAdmin(datos, edicion, rutOriginal = '') {
    const errores = {}
    const rutSinCambios = edicion && datos.rut.trim().toUpperCase() === rutOriginal.trim().toUpperCase()
    if (!rutSinCambios) {
        const rutError = validarRutRegistro(datos.rut)
        if (rutError) errores.rut = rutError
    }
    const errorNombre = validarNombrePersona(datos.nombre)
    if (errorNombre) errores.nombre = errorNombre
    const errorApellidoPaterno = validarApellidoPersona(datos.apellidoPaterno)
    if (errorApellidoPaterno) errores.apellidoPaterno = errorApellidoPaterno
    const errorApellidoMaterno = validarApellidoPersona(datos.apellidoMaterno, 'materno', false)
    if (errorApellidoMaterno) errores.apellidoMaterno = errorApellidoMaterno

    const correoError = validarCorreoPermitido(datos.correo)
    if (correoError) errores.correo = correoError
    if (!datos.telefono.trim()) {
        errores.telefono = 'El teléfono es obligatorio.'
    } else {
        const telefonoError = validarTelefonoPersona(datos.telefono)
        if (telefonoError) errores.telefono = telefonoError
    }

    if (!regionesVolcan.some(item => item.valor === datos.region)) {
        errores.region = 'Debe seleccionar una región.'
    }
    if (!datos.comuna) {
        errores.comuna = 'Debe seleccionar una comuna.'
    } else if (!(diccionarioComunas[datos.region] || []).some(item => item.valor === datos.comuna)) {
        errores.comuna = 'Debe seleccionar una comuna válida de la región.'
    }

    if (!datos.direccion.trim()) {
        errores.direccion = 'La dirección es obligatoria.'
    } else if (datos.direccion.trim().length > 300) {
        errores.direccion = 'La dirección no puede superar los 300 caracteres.'
    }

    if (!['cliente', 'vendedor', 'administrador'].includes(datos.rol)) {
        errores.rol = 'Debe seleccionar un rol.'
    }
    if (!edicion && !datos.password.trim()) {
        errores.password = 'La contraseña es obligatoria.'
    }
    if (datos.password && (datos.password.length < 4 || datos.password.length > 10)) {
        errores.password = 'La contraseña debe tener entre 4 y 10 caracteres.'
    }
    return errores
}
