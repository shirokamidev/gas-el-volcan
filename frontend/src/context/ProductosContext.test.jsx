import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { ProductosProvider, useProductos } from './ProductosContext'
import { establecerDatos } from '../services/productosApi'
import { solicitar } from '../services/api'

vi.mock('../services/api', () => ({ solicitar: vi.fn() }))

const base = { id: 301, codigo: 'CX301', nombre: 'Cilindro de prueba', categoria: '1', stock: 5 }

beforeEach(() => {
    establecerDatos([base])
    vi.clearAllMocks()
})

afterEach(() => vi.resetAllMocks())

describe('ProductosContext y persistencia mediante REST', () => {
    // Correcta: Los cambios se reflejan después de la respuesta del servidor
    it('Correcta: Crea, edita y elimina productos mediante la API', async () => {
        const nuevo = { ...base, id: 302, codigo: 'CX302' }
        const editado = { ...nuevo, stock: 12 }
        solicitar.mockResolvedValueOnce(nuevo).mockResolvedValueOnce([base, nuevo])
            .mockResolvedValueOnce(editado).mockResolvedValueOnce([base, editado])
            .mockResolvedValueOnce(null).mockResolvedValueOnce([base])
        const { result } = renderHook(() => useProductos(), { wrapper: ProductosProvider })

        await act(async () => expect(await result.current.guardarProducto(nuevo)).toBe(true))
        expect(result.current.productos).toEqual([base, nuevo])
        await act(async () => expect(await result.current.guardarProducto(editado)).toBe(true))
        expect(result.current.productos).toEqual([base, editado])
        await act(async () => expect(await result.current.eliminarProducto(302)).toBe(true))
        expect(result.current.productos).toEqual([base])
        expect(solicitar).toHaveBeenCalledWith('/productos', 'POST', nuevo)
        expect(solicitar).toHaveBeenCalledWith('/productos/302', 'PUT', editado)
        expect(solicitar).toHaveBeenCalledWith('/productos/302', 'DELETE')
    })

    // Incorrecta: Un conflicto no debe agregar un producto duplicado a la vista
    // Prueba corregida: Mantener el inventario confirmado cuando el servidor rechaza el registro
    it('Incorrecta: Conserva el inventario si la API rechaza el producto', async () => {
        solicitar.mockRejectedValueOnce(new Error('Código duplicado'))
        const { result } = renderHook(() => useProductos(), { wrapper: ProductosProvider })
        await act(async () => expect(await result.current.guardarProducto({ ...base, id: 302 })).toBe(false))
        expect(result.current.productos).toEqual([base])
    })
})
