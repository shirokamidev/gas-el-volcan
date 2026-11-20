import { beforeEach, describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { ProductosProvider, useProductos } from './ProductosContext'
const base = {
    id: 301,
    codigo: 'CX301',
    nombre: 'Cilindro de prueba',
    categoria: 'cilindros',
    precioResidencial: 8500,
    precioComercial: 8000,
    stock: 5,
    stockCritico: 2
}
function montarInventario() {
    return renderHook(() => useProductos(), {
        wrapper: ProductosProvider
    })
}
describe('ProductosContext y persistencia local', () => {
    beforeEach(() => {
        localStorage.clear()
        localStorage.setItem('productosVolcan', JSON.stringify([base]))
    })

    // Correcta: Las operaciones de productos deben sincronizar el estado con localStorage
    it('Correcta: Crea, edita y elimina productos sin perder el estado persistido', () => {
        const {
            result
        } = montarInventario()
        const nuevo = {
            ...base,
            id: 302,
            codigo: 'CX302',
            nombre: 'Regulador de prueba'
        }
        act(() => {
            expect(result.current.guardarProducto(nuevo)).toBe(true)
        })
        act(() => {
            expect(result.current.guardarProducto({
                ...nuevo,
                stock: 12
            })).toBe(true)
        })
        expect(JSON.parse(localStorage.getItem('productosVolcan')).find(item => item.id === 302).stock).toBe(12)
        act(() => {
            expect(result.current.eliminarProducto(302)).toBe(true)
        })
        expect(result.current.productos).toHaveLength(1)
        expect(JSON.parse(localStorage.getItem('productosVolcan'))).toHaveLength(1)
        act(() => { expect(result.current.actualizarProductos({ id: 1 })).toBe(false) })
        act(() => { expect(result.current.actualizarProductos([{ ...base, stock: -4 }])).toBe(false) })
        act(() => { expect(result.current.actualizarProductos([{ ...base, precioResidencial: Infinity }])).toBe(false) })
        act(() => { expect(result.current.actualizarProductos([{ ...base, precioComercial: -10 }])).toBe(false) })
        expect(result.current.productos[0].id).toBe(base.id)
    })

    // Incorrecta: El identificador numérico no debe permitir dos productos con el mismo código comercial
    // Prueba corregida: Normalizar el código y comprobar que no exista otro registro con el mismo identificador
    it('Incorrecta: Impide duplicar un código de producto al registrar otra ficha desde el contexto', () => {
        const { result } = montarInventario()
        let guardado = true
        act(() => {
            guardado = result.current.guardarProducto({ ...base, id: 302, nombre: 'Otro cilindro' })
        })
        expect(guardado).toBe(false)
        expect(result.current.productos).toHaveLength(1)
    })
})
