// Validaciones de ingreso y registro de usuarios
import { validarRequerido } from './validacionesCampos'
import { validarRutConsulta } from './validacionesPedidos'
import { diccionarioComunas } from '../services/sucursalesApi'
import { validarNombrePersona, validarApellidoPersona, validarCorreoPermitido, validarTelefonoPersona } from './validacionesPersonales'

// Registro, administración y rastreo comparten las mismas reglas de RUT.
export function validarRutRegistro(rutRegistro) {
    return validarRutConsulta(rutRegistro)
}

// Valida la extensión permitida de la contraseña en la Sucursal Virtual
export function validarPasswordLogin(passwordLogin) {
    if (!validarRequerido(passwordLogin)) return 'La contraseña es obligatoria.'
    if (passwordLogin.length < 4 || passwordLogin.length > 10) return 'La contraseña debe tener entre 4 y 10 caracteres.'
    return ''
}

// Comprueba los campos obligatorios del formulario de inicio de sesión
export function validarFormularioLogin(datos) {
    return {
        correoLogin: validarCorreoPermitido(datos.correoLogin),
        passwordLogin: validarPasswordLogin(datos.passwordLogin)
    }
}

// Valida los datos personales y de contacto solicitados en el registro
export function validarFormularioRegistro(datos) {
    const errores = {
        rutRegistro: validarRutRegistro(datos.rutRegistro),
        nombreRegistro: validarNombrePersona(datos.nombreRegistro),
        apellidoPaternoRegistro: validarApellidoPersona(datos.apellidoPaternoRegistro),
        correoRegistro: validarCorreoPermitido(datos.correoRegistro),
        correoConfirmRegistro: '',
        passwordRegistro: validarPasswordLogin(datos.passwordRegistro),
        passwordConfirmRegistro: '',
        telefonoRegistro: validarTelefonoPersona(datos.telefonoRegistro),
        regionRegistro: '',
        comunaRegistro: '',
        calleRegistro: '',
        terminosRegistro: ''
    }

    if (!validarRequerido(datos.correoConfirmRegistro)) {
        errores.correoConfirmRegistro = 'Debe repetir el correo electrónico.'
    } else {
        const errorCorreoConfirmado = validarCorreoPermitido(datos.correoConfirmRegistro)
        if (errorCorreoConfirmado) {
            errores.correoConfirmRegistro = errorCorreoConfirmado
        } else if (datos.correoRegistro.trim().toLowerCase() !== datos.correoConfirmRegistro.trim().toLowerCase()) {
            errores.correoConfirmRegistro = 'Los correos electrónicos no coinciden.'
        }
    }

    if (!validarRequerido(datos.passwordConfirmRegistro)) {
        errores.passwordConfirmRegistro = 'Debe repetir la contraseña.'
    } else if (datos.passwordRegistro !== datos.passwordConfirmRegistro) {
        errores.passwordConfirmRegistro = 'Las contraseñas no coinciden.'
    }

    if (!['Región de Ñuble', 'Región del Biobío'].includes(datos.regionRegistro)) {
        errores.regionRegistro = 'Debe seleccionar una región.'
    }

    if (!validarRequerido(datos.comunaRegistro)) {
        errores.comunaRegistro = 'Debe seleccionar una comuna.'
    } else {
        const comunas = diccionarioComunas[datos.regionRegistro] || []
        if (!comunas.some(comuna => comuna.valor === datos.comunaRegistro)) {
            errores.comunaRegistro = 'La comuna no corresponde a la región seleccionada.'
        }
    }

    if (!validarRequerido(datos.calleRegistro)) {
        errores.calleRegistro = 'La dirección es obligatoria.'
    } else if (datos.calleRegistro.trim().length > 300) {
        errores.calleRegistro = 'La dirección no puede superar los 300 caracteres.'
    }

    if (!datos.terminosRegistro) {
        errores.terminosRegistro = 'Debes aceptar los términos y condiciones.'
    }

    return errores
}
