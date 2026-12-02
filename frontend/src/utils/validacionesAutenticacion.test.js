import { describe, expect, it } from 'vitest'
import { validarRutRegistro, validarFormularioRegistro, validarFormularioLogin, validarPasswordLogin } from './validacionesAutenticacion'

const registro = {
    rutRegistro: '190110222',
    nombreRegistro: 'Elena',
    apellidoPaternoRegistro: 'Rojas',
    correoRegistro: 'elena.rojas@gmail.com',
    correoConfirmRegistro: 'elena.rojas@gmail.com',
    passwordRegistro: 'clave123',
    passwordConfirmRegistro: 'clave123',
    telefonoRegistro: '912345678',
    regionRegistro: 'Región de Ñuble',
    comunaRegistro: 'Chillán',
    calleRegistro: 'Los Puelches 123',
    terminosRegistro: true
}

describe('Registro de usuarios', () => {
    // Correcta: El dígito verificador no depende de una conexión con servicios externos
    it('Correcta: Detecta un RUT sin dígito verificador válido', () => {
        expect(validarRutRegistro('190110222')).toBe('')
        expect(validarRutRegistro('19011022K')).not.toBe('')
        expect(validarRutRegistro('')).toBe('El RUT es obligatorio.')
        expect(validarRutRegistro('19.011.022-2')).not.toBe('')

        const registroValido = validarFormularioRegistro(registro)
        expect(Object.values(registroValido).every(error => error === '')).toBe(true)

        // El registro y el acceso conservan las mismas reglas para las contraseñas
        expect(validarPasswordLogin('')).toBe('La contraseña es obligatoria.')
        expect(validarPasswordLogin('abc')).not.toBe('')
        expect(validarPasswordLogin('clave123')).toBe('')
        expect(validarFormularioLogin({ correoLogin: '', passwordLogin: '' }).passwordLogin).not.toBe('')

        const inconsistentes = validarFormularioRegistro({
            ...registro,
            correoConfirmRegistro: 'ignacio.perez@gmail.com',
            passwordConfirmRegistro: 'otraClave',
            regionRegistro: 'atacama',
            comunaRegistro: '',
            calleRegistro: '',
            terminosRegistro: false
        })
        expect(inconsistentes.correoConfirmRegistro).not.toBe('')
        expect(inconsistentes.passwordConfirmRegistro).not.toBe('')
        expect(inconsistentes.regionRegistro).not.toBe('')
        expect(inconsistentes.comunaRegistro).not.toBe('')
        expect(inconsistentes.calleRegistro).not.toBe('')
        expect(inconsistentes.terminosRegistro).not.toBe('')
        const correoRepetidoInvalido = validarFormularioRegistro({
            ...registro,
            correoConfirmRegistro: 'elena.rojas@'
        })
        expect(correoRepetidoInvalido.correoConfirmRegistro).toBe('Completa el dominio después de @.')
    })

    // Incorrecta: No basta con seleccionar comuna si pertenece a otra región
    // Prueba corregida: Comprobar que la comuna pertenezca a la región y reiniciarla cuando cambie la selección
    it('Incorrecta: Rechaza una comuna de Biobío cuando la región seleccionada es Ñuble', () => {
        const errores = validarFormularioRegistro({ ...registro, comunaRegistro: 'Concepción' })
        expect(errores.comunaRegistro).not.toBe('')
    })
})
