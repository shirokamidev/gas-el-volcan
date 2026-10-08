import { describe, it, expect } from 'vitest'
import { validarRequerido, validarCorreo } from './validacionesCampos'
describe('validacionesCampos', () => {
    // Correcta: Los formatos inválidos deben rechazarse sin aceptar campos vacíos
    it('Correcta: Detecta los campos con espacios y los correos mal formados', () => {
        expect(validarRequerido('   ')).toBe(false)
        expect(validarRequerido(null)).toBe(false)
        expect(validarRequerido(undefined)).toBe(false)
        expect(validarRequerido('Chillán')).toBe(true)
        expect(validarCorreo('persona@duoc.cl')).toBe(true)
        expect(validarCorreo(' PERSONA@DUOC.CL ')).toBe(true)
        expect(validarCorreo('persona@duoc')).toBe(false)
        expect(validarCorreo(123)).toBe(false)
        expect(validarCorreo('persona@duoc..cl')).toBe(false)
        expect(validarCorreo('.persona@duoc.cl')).toBe(false)
        expect(validarCorreo('persona.@duoc.cl')).toBe(false)
        expect(validarCorreo('persona@@duoc.cl')).toBe(false)
    })

    // Incorrecta: Los segmentos de dominio también deben cumplir las reglas de nombres DNS
    // Prueba corregida: Rechazar caracteres invisibles que aparentan completar un campo obligatorio
    it('Incorrecta: Rechaza un dominio con segmento iniciado por guion', () => {
        expect(validarCorreo('persona@-duoc.cl')).toBe(false)
        expect(validarCorreo('persona@duoc.cl')).toBe(true)
    })
})
