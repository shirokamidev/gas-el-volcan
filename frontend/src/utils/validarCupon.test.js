import { describe, expect, it } from 'vitest'
import { validarCupon } from './validarCupon'

describe('Validación de cupones', () => {
    // Correcta: El descuento autorizado es independiente de mayúsculas y espacios exteriores
    it('Correcta: Aplica VOLCAN15 e invalida otros códigos', () => {
        expect(validarCupon(' volcan15 ').descuento).toBe(0.15)
        expect(validarCupon('OTRO').valido).toBe(false)
    })

    // Un valor nulo recuperado del almacenamiento no debe interrumpir el checkout
    // Incorrecta: La recuperación puede entregar un cupón nulo o un tipo distinto a texto
    // Prueba corregida: Validar el tipo antes de limpiar la cadena, sin conceder descuentos
    it('Incorrecta: Rechaza códigos no textuales sin interrumpir el proceso de compra', () => {
        for (const codigo of [null, undefined, 2026, { codigo: 'VOLCAN15' }]) {
            expect(() => validarCupon(codigo)).not.toThrow()
            expect(validarCupon(codigo).valido).toBe(false)
        }
    })
})
