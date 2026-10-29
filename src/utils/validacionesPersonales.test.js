import { describe, expect, it } from 'vitest'
import { validarNombrePersona, validarApellidoPersona, validarTelefonoPersona, validarCorreoPermitido } from './validacionesPersonales'

describe('Validaciones personales', () => {
    // Correcta: Los teléfonos opcionales respetan los nueve dígitos cuando se proporcionan
    it('Correcta: Distingue un celular válido de uno con símbolos', () => {
        expect(validarTelefonoPersona('912345678')).toBe('')
        expect(validarTelefonoPersona('912-345678')).not.toBe('')

        // El contacto puede omitir el teléfono, pero no guardar valores falsos
        expect(validarTelefonoPersona('')).toBe('')
        expect(validarTelefonoPersona('-912345678')).toBe('El teléfono no puede ser un número negativo.')
        expect(validarTelefonoPersona('91234a678')).toBe('El teléfono no puede contener letras.')
        expect(validarTelefonoPersona('91234567')).toBe('Debe contener exactamente 9 dígitos numéricos.')

        // Los campos de identidad mantienen límites coherentes con el registro
        expect(validarNombrePersona('Camila Soto')).toBe('')
        expect(validarApellidoPersona('Pérez')).toBe('')
        expect(validarApellidoPersona('Soto3')).toBe('El apellido paterno no puede contener números.')
        expect(validarApellidoPersona('', 'materno', false)).toBe('')
        expect(validarNombrePersona('Camila 123')).toBe('El nombre no puede contener números.')
        expect(validarNombrePersona('Camila@')).toBe('El nombre solo debe contener letras y espacios.')
        expect(validarNombrePersona('')).toBe('El nombre es obligatorio.')
        expect(validarNombrePersona('A'.repeat(101))).toBe('El nombre no puede superar los 100 caracteres.')

        // Login, registro, creación y edición de usuarios aplican las mismas causas de error
        expect(validarCorreoPermitido('')).toBe('El correo es obligatorio.')
        expect(validarCorreoPermitido('camila')).toBe('El correo debe incluir el símbolo @.')
        expect(validarCorreoPermitido('@gmail.com')).toBe('Escribe tu usuario antes del símbolo @.')
        expect(validarCorreoPermitido('camila@')).toBe('Completa el dominio después de @.')
        expect(validarCorreoPermitido('camila@@gmail.com')).toBe('El correo solo puede contener un símbolo @.')
        expect(validarCorreoPermitido('camila @gmail.com')).toBe('El correo no puede contener espacios.')
        expect(validarCorreoPermitido('camila@otro.cl')).toBe('Use un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.')
        expect(validarCorreoPermitido('camila@profesor.duoc.cl')).toBe('')
        expect(validarCorreoPermitido('camila@duoc.cl')).toBe('')
        expect(validarCorreoPermitido('camila@gmail.com')).toBe('')
    })

    // Incorrecta: Una cadena invisible no constituye la identidad de una persona
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: No admite un nombre compuesto únicamente por caracteres invisibles', () => {
        expect(validarNombrePersona('\u200b\u200b')).not.toBe('')
    })
})
