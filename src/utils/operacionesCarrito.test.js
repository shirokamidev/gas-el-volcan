import { describe, it, expect } from 'vitest'
import { agregarProducto, restarUnidad, sumarUnidad, eliminarProducto } from './operacionesCarrito'
describe('operacionesCarrito', () => {
    // Correcta: Las operaciones no deben superar stock ni mutar el arreglo original
    it('Correcta: Respeta inventario y no altera los datos de entrada', () => {
        const producto = {
            id: 7,
            nombre: 'Cilindro',
            stock: 3,
            cantidad: 1
        }
        const original = [producto]
        const actualizado = agregarProducto(original, producto, 3, 7)
        expect(actualizado[0].cantidad).toBe(3)
        expect(original[0].cantidad).toBe(1)
        expect(restarUnidad(actualizado, 7)[0].cantidad).toBe(2)
        expect(sumarUnidad(actualizado, 7)[0].cantidad).toBe(3)
        expect(eliminarProducto(actualizado, 7)).toHaveLength(0)
        const nuevo = { ...producto, id: 8, cantidad: undefined }
        const agregado = agregarProducto(actualizado, nuevo, 2, 8)
        expect(agregado).toHaveLength(2)
        expect(agregado[1].cantidad).toBe(2)
        expect(() => agregarProducto(agregado, nuevo, -1, 8)).toThrow()
        expect(() => agregarProducto(agregado, { ...nuevo, stock: NaN }, 1, 9)).toThrow()
    })

    // Incorrecta: Una cantidad previa corrupta no debe permitir que la suma mantenga valores imposibles
    // Prueba corregida: Validar las unidades y los límites de compra al reconstruir o actualizar el carrito
    it('Incorrecta: Repara una cantidad negativa recuperada antes de añadir nuevas unidades', () => {
        const producto = { id: 7, nombre: 'Cilindro', stock: 8 }
        const anterior = [{ ...producto, cantidad: -4 }]
        const resultado = agregarProducto(anterior, producto, 1, 7)
        expect(resultado[0].cantidad).toBeGreaterThan(0)
        expect(resultado[0].cantidad).toBeLessThanOrEqual(producto.stock)
    })
})
