import { describe, expect, it } from 'vitest'
import { validarCheckout } from './validacionesCheckout'

const direccionValida = {
    nombre: 'Elena Rojas',
    telefono: '912345678',
    region: 'Región de Ñuble',
    comuna: 'Chillán',
    direccion: 'Los Puelches 123'
}

describe('validarCheckout y domicilio de entrega', () => {
    // Correcta: Comprueba región, comuna y aceptación utilizando datos locales válidos
    it('Correcta: Acepta una entrega válida y exige aceptar los términos', () => {
        expect(Object.values(validarCheckout(direccionValida, true)).every(error => !error)).toBe(true)
        expect(validarCheckout(direccionValida, false).aceptado).not.toBe('')

        const datosIncompletos = {
            nombre: '', telefono: '', region: 'atacama', comuna: 'Chillán', direccion: '  '
        }
        const errores = validarCheckout(datosIncompletos, false)
        expect(errores.nombre).not.toBe('')
        expect(errores.telefono).toBe('El teléfono es obligatorio.')
        expect(errores.region).toBe('Debe seleccionar una región.')
        expect(errores.comuna).toBe('Debe seleccionar una comuna.')
        expect(errores.direccion).toBe('La dirección es obligatoria.')
        expect(errores.aceptado).not.toBe('')

        const otroTelefono = validarCheckout({ ...direccionValida, telefono: '123' }, true)
        expect(otroTelefono.telefono).not.toBe('')
        const otraComuna = validarCheckout({ ...direccionValida, comuna: 'Concepción' }, true)
        expect(otraComuna.comuna).not.toBe('')

        const referenciaLarga = 'a'.repeat(101)
        const errorReferencia = validarCheckout({ ...direccionValida, referencia: referenciaLarga }, true)
        expect(errorReferencia.referencia).toContain('100 caracteres')
        expect(validarCheckout({ ...direccionValida, referencia: 'a'.repeat(100) }, true).referencia).toBe('')
    })

    // Un domicilio copiado puede contener caracteres de ancho cero que trim no elimina
    // Incorrecta: No debe persistirse una orden de entrega cuyo domicilio sea visualmente vacío
    // Prueba corregida: Normalizar caracteres invisibles y validar el texto significativo
    it('Incorrecta: Rechaza domicilios que solo contienen caracteres Unicode invisibles', () => {
        const direccionInvisible = '\u200B\u2060\u200D'
        const errores = validarCheckout({ ...direccionValida, direccion: direccionInvisible }, true)
        expect(errores.direccion).toBeTruthy()

        const datosLegitimos = { ...direccionValida, direccion: 'Calle Volcán 125, casa 2' }
        expect(validarCheckout(datosLegitimos, true).direccion).toBe('')
    })
})
