import { describe, expect, it } from 'vitest'
import { buscarOferta, obtenerPrecioVenta } from './preciosOfertas'

describe('Precio efectivo y descuentos', () => {
    // Correcta: El importe con oferta debe ser calculado sin mutar el producto
    it('Correcta: Aplica una rebaja de diez por ciento al segundo producto', () => {
        const producto = { id: 2, precioResidencial: 12000 }
        expect(buscarOferta(2).porcentaje).toBe(10)
        expect(obtenerPrecioVenta(producto)).toBe(10800)
        expect(producto.precioResidencial).toBe(12000)
    })

    // Incorrecta: Un precio corrupto no puede convertirse en una oferta con valor negativo
    // Prueba corregida: Comprobar importes finitos y contrastar el precio del carrito con el catálogo antes de confirmar
    it('Incorrecta: Evita producir descuentos monetarios negativos desde precios alterados', () => {
        expect(obtenerPrecioVenta({ id: 2, precioResidencial: -12000 })).toBeGreaterThanOrEqual(0)
    })
})
