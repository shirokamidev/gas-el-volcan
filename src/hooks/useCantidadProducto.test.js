import { describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import useCantidadProducto from './useCantidadProducto'

describe('Cantidad disponible durante una compra', () => {
    // Correcta: El selector respeta el stock aunque el usuario presione sumar varias veces
    it('Correcta: Mantiene la selección entre una unidad y el inventario disponible', () => {
        const { result } = renderHook(() => useCantidadProducto(2))
        act(() => {
            result.current.sumar()
            result.current.sumar()
            result.current.sumar()
        })
        expect(result.current.cantidad).toBe(2)
        act(() => {
            result.current.restar()
            result.current.restar()
        })
        expect(result.current.cantidad).toBe(1)

        // El selector también debe conservar la cantidad cuando ya no queda inventario
        const agotado = renderHook(() => useCantidadProducto(0))
        act(() => {
            agotado.result.current.sumar()
        })
        expect(agotado.result.current.cantidad).toBe(0)
        expect(result.current.cantidad).toBe(1)
    })

    // Incorrecta: Un producto que se agota no puede seguir mostrando una unidad reservable
    // Prueba corregida: Validar las unidades y los límites de compra al reconstruir o actualizar el carrito
    it('Incorrecta: Ajusta la cantidad al agotarse el producto mientras se compra', () => {
        const { result, rerender } = renderHook(({ stock }) => useCantidadProducto(stock), {
            initialProps: { stock: 3 }
        })
        act(() => result.current.sumar())
        rerender({ stock: 0 })
        expect(result.current.cantidad).toBe(0)
    })
})
