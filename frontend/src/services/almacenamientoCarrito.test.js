import { beforeEach, describe, expect, it } from 'vitest'
import { cargarCarrito, guardarCarrito } from './almacenamientoCarrito'

const valido = { id: 7, precioResidencial: 6500, cantidad: 2, stock: 10 }

describe('Restauración del carrito', () => {
    beforeEach(() => localStorage.clear())

    // Correcta: Recupera una compra coherente desde localStorage
    it('Correcta: Recupera una compra coherente desde localStorage', () => {
        localStorage.setItem('carritoVolcan', JSON.stringify([valido]))
        expect(cargarCarrito()).toEqual([valido])

        guardarCarrito([{ ...valido, cantidad: 4 }])
        expect(cargarCarrito()[0].cantidad).toBe(4)
        localStorage.removeItem('carritoVolcan')
        expect(cargarCarrito()).toEqual([])
        localStorage.setItem('carritoVolcan', JSON.stringify([]))
        expect(cargarCarrito()).toEqual([])
        localStorage.setItem('carritoVolcan', JSON.stringify({ producto: valido }))
        expect(cargarCarrito()).toEqual([])
    })

    // Incorrecta: Debe sanear la línea corrupta sin perder una compra válida anterior
    // Prueba corregida: Validar cantidades enteras no negativas y aislar las líneas corruptas durante la recuperación
    it('Incorrecta: Excluye cantidades negativas y conserva todos los artículos válidos', () => {
        const otroValido = { ...valido, id: 9, cantidad: 3 }
        const corrupto = { ...valido, id: 8, cantidad: -9 }
        localStorage.setItem('carritoVolcan', JSON.stringify([valido, corrupto, otroValido]))
        const restaurado = cargarCarrito()
        expect(restaurado).toEqual([valido, otroValido])
        expect(restaurado.map(item => item.id)).toEqual([7, 9])
    })
})
