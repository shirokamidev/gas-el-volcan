import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { ProductosProvider } from './ProductosContext'
import { CarritoProvider, useCarrito } from './CarritoContext'
import { establecerDatos } from '../services/productosApi'
import { iniciarCarrito } from '../services/almacenamientoCarrito'
import { solicitar } from '../services/api'

vi.mock('../services/api', () => ({ solicitar: vi.fn() }))

const producto = { id: 701, codigo: 'CL701', nombre: 'Cilindro prueba', categoria: '1', stock: 5, precioResidencial: 6500 }

function proveedores({ children }) {
    return <ProductosProvider><CarritoProvider>{children}</CarritoProvider></ProductosProvider>
}

beforeEach(() => {
    establecerDatos([producto])
    vi.clearAllMocks()
    vi.spyOn(window, 'alert').mockImplementation(() => {})
})

afterEach(() => vi.restoreAllMocks())

describe('CarritoContext y persistencia mediante REST', () => {
    // Correcta: Se recupera el carrito del servidor y las cantidades respetan el stock
    it('Correcta: Actualiza cantidades y vacía el carrito con la API', async () => {
        solicitar.mockResolvedValueOnce([{ id: 701, cantidad: 4 }])
        await iniciarCarrito()
        const { result } = renderHook(() => useCarrito(), { wrapper: proveedores })
        expect(result.current.totalItems).toBe(4)

        solicitar.mockResolvedValueOnce([{ id: 701, cantidad: 5 }])
        await act(async () => result.current.sumarCantidad(701))
        expect(result.current.totalItems).toBe(5)
        expect(solicitar).toHaveBeenCalledWith('/carritos', 'PUT', [{ id: 701, cantidad: 5 }])

        solicitar.mockResolvedValueOnce([])
        await act(async () => result.current.vaciarCarrito())
        expect(result.current.carrito).toEqual([])
    })

    // Incorrecta: Una cantidad inválida o un conflicto no debe modificar el carrito confirmado
    // Prueba corregida: Excluir cantidades negativas y conservar el último estado aceptado
    it('Incorrecta: Descarta cantidades negativas y conserva el carrito ante un error', async () => {
        solicitar.mockResolvedValueOnce([{ id: 701, cantidad: -3 }])
        await iniciarCarrito()
        const { result } = renderHook(() => useCarrito(), { wrapper: proveedores })
        expect(result.current.totalItems).toBe(0)
        solicitar.mockRejectedValueOnce(new Error('Stock insuficiente'))
        await act(async () => result.current.agregarAlCarrito(701, 1))
        expect(result.current.totalItems).toBe(0)
    })
})
