import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { ProductosProvider } from './ProductosContext'
import { CarritoProvider, useCarrito } from './CarritoContext'

const producto = {
    id: 701, codigo: 'CL701', nombre: 'Cilindro prueba', categoria: 'cilindros',
    stock: 5, stockCritico: 2, precioResidencial: 6500, precioComercial: 6000
}
function proveedores({ children }) {
    return <ProductosProvider><CarritoProvider>{children}</CarritoProvider></ProductosProvider>
}

describe('CarritoContext y restauración de cantidades', () => {
    beforeEach(() => {
        localStorage.clear()
        localStorage.setItem('productosVolcan', JSON.stringify([producto]))
    })

    // Correcta: La compra se mantiene dentro del stock al sumar, restar y restaurar artículos
    it('Correcta: Reconcila el carrito con inventario, unidades y almacenamiento', () => {
        localStorage.setItem('carritoVolcan', JSON.stringify([{ ...producto, cantidad: 4 }]))
        const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {})
        try {
            const { result, unmount } = renderHook(() => useCarrito(), { wrapper: proveedores })
            expect(result.current.carrito[0].cantidad).toBe(4)
            expect(result.current.totalItems).toBe(4)
            act(() => result.current.sumarCantidad(producto.id))
            expect(result.current.carrito[0].cantidad).toBe(5)
            act(() => result.current.restarCantidad(producto.id))
            expect(result.current.carrito[0].cantidad).toBe(4)
            act(() => result.current.eliminarDelCarrito(producto.id))
            expect(result.current.carrito).toHaveLength(0)
            act(() => result.current.agregarAlCarrito(999999, 3))
            expect(result.current.carrito).toHaveLength(0)
            act(() => result.current.agregarAlCarrito(producto.id, 2))
            expect(result.current.carrito[0].cantidad).toBe(2)
            expect(result.current.totalItems).toBe(2)
            expect(alerta).toHaveBeenCalledTimes(1)

            // La carga de grandes cantidades no debe superar el inventario disponible
            act(() => result.current.agregarAlCarrito(producto.id, 30))
            expect(result.current.carrito[0].cantidad).toBe(5)
            act(() => result.current.sumarCantidad(999999))
            expect(result.current.carrito[0].cantidad).toBe(5)
            expect(alerta).toHaveBeenCalledTimes(2)

            act(() => result.current.vaciarCarrito())
            expect(result.current.carrito).toHaveLength(0)
            expect(JSON.parse(localStorage.getItem('carritoVolcan'))).toHaveLength(0)
            unmount()

            // Una ficha eliminada del catálogo no puede reaparecer en el carrito guardado
            localStorage.setItem('carritoVolcan', JSON.stringify([{ ...producto, id: 999, cantidad: 2 }]))
            const sinProducto = renderHook(() => useCarrito(), { wrapper: proveedores })
            expect(sinProducto.result.current.carrito).toHaveLength(0)
            expect(sinProducto.result.current.totalItems).toBe(0)
            sinProducto.unmount()

            // Si el inventario informa stock cero, tampoco deben quedar unidades disponibles
            localStorage.setItem('productosVolcan', JSON.stringify([{ ...producto, stock: 0 }]))
            localStorage.setItem('carritoVolcan', JSON.stringify([{ ...producto, cantidad: 2 }]))
            const agotado = renderHook(() => useCarrito(), { wrapper: proveedores })
            expect(agotado.result.current.carrito).toHaveLength(0)
            agotado.unmount()
        } finally {
            alerta.mockRestore()
        }
    })

    // Incorrecta: Un carrito alterado en disco no debe producir unidades negativas después de restaurarlo
    // Prueba corregida: Validar cantidades enteras no negativas y aislar las líneas corruptas durante la recuperación
    it('Incorrecta: No conserva cantidades negativas al reconstruir el carrito', () => {
        localStorage.setItem('carritoVolcan', JSON.stringify([{ ...producto, cantidad: -3 }]))
        const { result } = renderHook(() => useCarrito(), { wrapper: proveedores })
        expect(result.current.carrito.every(item => item.cantidad > 0)).toBe(true)
    })
})
