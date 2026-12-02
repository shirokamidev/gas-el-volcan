import { validarRequerido, validarCorreo } from './validacionesCampos'

// Comprueba que los nombres y apellidos no incluyan números ni símbolos
function validarCaracteresPersona(valor, nombreCampo) {
    if (/[0-9]/.test(valor)) return `${nombreCampo} no puede contener números.`
    if (/[!@#$%^&*+=<>/?\\|{}\[\];:]/.test(valor)) return `${nombreCampo} solo debe contener letras y espacios.`
    return ''
}

// Verifica que el nombre de contacto respete la extensión permitida
export function validarNombrePersona(nombre) {
    if (!validarRequerido(nombre)) return 'El nombre es obligatorio.'
    if (nombre.trim().length > 100) return 'El nombre no puede superar los 100 caracteres.'
    return validarCaracteresPersona(nombre, 'El nombre')
}

// Valida apellidos obligatorios y opcionales en los formularios de usuario
export function validarApellidoPersona(apellido, tipo = 'paterno', obligatorio = true) {
    const valor = String(apellido || '').trim()
    if (!valor) {
        if (obligatorio) return `El apellido ${tipo} es obligatorio.`
        return ''
    }
    if (valor.length > 100) return `El apellido ${tipo} no puede superar los 100 caracteres.`
    return validarCaracteresPersona(valor, `El apellido ${tipo}`)
}

// Verifica el formato y los dominios de correo admitidos en el formulario
export function validarCorreoPermitido(correo) {
    const correoLimpio = String(correo || '').trim()

    if (!validarRequerido(correoLimpio)) return 'El correo es obligatorio.'
    if (correoLimpio.length > 100) return 'El correo no puede superar los 100 caracteres.'
    if (/\s/.test(correoLimpio)) return 'El correo no puede contener espacios.'

    const cantidadArrobas = (correoLimpio.match(/@/g) || []).length
    if (!cantidadArrobas) return 'El correo debe incluir el símbolo @.'
    if (cantidadArrobas > 1) return 'El correo solo puede contener un símbolo @.'

    const [usuario, dominio] = correoLimpio.split('@')
    if (!usuario) return 'Escribe tu usuario antes del símbolo @.'
    if (!dominio) return 'Completa el dominio después de @.'
    if (!validarCorreo(correoLimpio)) return 'Ingresa un correo electrónico válido.'

    const dominiosPermitidos = /@(gmail\.com|duoc\.cl|profesor\.duoc\.cl)$/i
    if (!dominiosPermitidos.test(correoLimpio)) {
        return 'Use un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.'
    }

    return ''
}

// Verifica que el teléfono opcional no tenga letras, signos ni números negativos
export function validarTelefonoPersona(telefono) {
    const telefonoLimpio = String(telefono || '').trim()

    if (!telefonoLimpio) return ''
    if (/^[-−]/.test(telefonoLimpio)) return 'El teléfono no puede ser un número negativo.'
    if (/[a-záéíóúüñ]/i.test(telefonoLimpio)) return 'El teléfono no puede contener letras.'
    if (/[^0-9]/.test(telefonoLimpio)) return 'El teléfono solo debe contener números, sin espacios ni símbolos.'
    if (telefonoLimpio.length !== 9) return 'Debe contener exactamente 9 dígitos numéricos.'

    return ''
}
