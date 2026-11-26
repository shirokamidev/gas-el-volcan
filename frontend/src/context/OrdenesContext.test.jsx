import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { OrdenesProvider, useOrdenes } from './OrdenesContext'
import { establecerDatos } from '../services/ordenesApi'
import { solicitar } from '../services/api'

vi.mock('../services/api', () => ({ solicitar: vi.fn() }))
const sesion = vi.hoisted(() => ({ usuarioActual: { id: 1 } }))
vi.mock('../hooks/useAuth', () => ({ useAuth: () => sesion }))
vi.mock('./ProductosContext', () => ({ useProductos: () => ({ recargarProductos: vi.fn().mockResolvedValue(null) }) }))

const inicial = { id: 5, numero: 'GV-443921-590624', etapa: 0, estado: 'Pedido recibido' }

beforeEach(() => {
    establecerDatos([inicial])
    vi.resetAllMocks()
    solicitar.mockResolvedValue([inicial])
})

afterEach(() => vi.resetAllMocks())

describe('OrdenesContext y operaciones REST', () => {
    // Correcta: El pedido y sus cambios de estado provienen del servidor
    it('Correcta: Confirma el pedido y actualiza su etapa', async () => {
        const { result } = renderHook(() => useOrdenes(), { wrapper: OrdenesProvider })
        await waitFor(() => expect(result.current.ordenes).toEqual([inicial]))
        const pedido = { id: 6, numero: 'GV-111111-222222', etapa: 0 }
        solicitar.mockResolvedValueOnce(pedido)
        await act(async () => expect(await result.current.confirmarPedido({ productos: [] })).toEqual(pedido))
        expect(result.current.ordenes).toContainEqual(pedido)
        solicitar.mockResolvedValueOnce({ ...inicial, etapa: 1 })
        await act(async () => expect(await result.current.cambiarEstado(inicial.id, 'Preparando pedido', 1)).toBe(true))
        expect(solicitar).toHaveBeenCalledWith(`/pedidos/${inicial.id}/estado`, 'PUT', { etapa: 1 })
    })

    // Incorrecta: Una etapa rechazada por el servidor no puede cambiar el pedido
    // Prueba corregida: Conservar la etapa anterior si la solicitud devuelve error
    it('Incorrecta: No aplica una etapa de despacho inválida', async () => {
        const { result } = renderHook(() => useOrdenes(), { wrapper: OrdenesProvider })
        await waitFor(() => expect(result.current.ordenes).toEqual([inicial]))
        solicitar.mockRejectedValueOnce(new Error('Etapa inválida'))
        await act(async () => expect(await result.current.cambiarEstado(inicial.id, 'Teleportado', 99)).toBe(false))
        expect(result.current.ordenes[0].etapa).toBe(0)
    })
})
