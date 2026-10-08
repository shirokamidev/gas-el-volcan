import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, renderHook } from '@testing-library/react'
import { OrdenesProvider, useOrdenes } from './OrdenesContext'
import { duracionRecorrido } from '../data/recorridosData'

const inicial = {
    id: 5, numero: 'GV-443921-590624', rut: '123456785',
    etapa: 0, estado: 'Pedido recibido', inicioRecorrido: null
}
function montar() {
    return renderHook(() => useOrdenes(), { wrapper: OrdenesProvider })
}

describe('OrdenesContext y etapas del despacho', () => {
    beforeEach(() => {
        localStorage.clear()
        localStorage.setItem('ordenesVolcan', JSON.stringify([inicial]))
    })

    // Correcta: La orden mantiene su folio, se persiste y sincroniza una actualización externa
    it('Correcta: Confirma, actualiza y sincroniza pedidos desde el almacenamiento', () => {
        const { result, unmount } = montar()
        let pedido
        act(() => { pedido = result.current.confirmarPedido({ rut: '123456785', productos: [], total: 3000 }) })
        expect(pedido.numero).toMatch(/^GV-\d{6}-\d{6}$/)
        expect(result.current.ordenes).toHaveLength(2)
        act(() => result.current.cambiarEstado('GV-443921-590624', 'Preparando pedido', 1))
        expect(result.current.ordenes.find(item => item.numero === inicial.numero).etapa).toBe(1)

        // Una actualización dirigida a otro folio no puede modificar esta orden
        act(() => result.current.cambiarEstado('GV-364304-869303', 'Preparando pedido', 1))
        expect(result.current.ordenes.find(item => item.numero === inicial.numero).estado).toBe('Preparando pedido')
        act(() => result.current.cambiarEstado('GV-443921-590624', 'En camino', 2))
        const enCamino = result.current.ordenes.find(item => item.numero === inicial.numero)
        expect(enCamino.etapa).toBe(2)
        expect(enCamino.vehiculo).toMatch(/^[A-Z]{4}-\d{2}$/)
        expect(typeof enCamino.inicioRecorrido).toBe('number')
        const almacenadas = JSON.parse(localStorage.getItem('ordenesVolcan'))
        expect(almacenadas).toHaveLength(2)
        almacenadas[0].estado = 'Preparando pedido'
        localStorage.setItem('ordenesVolcan', JSON.stringify(almacenadas))
        act(() => fireEvent(window, new StorageEvent('storage', { key: 'ordenesVolcan' })))
        expect(result.current.ordenes[0].estado).toBe('Preparando pedido')
        unmount()

        // Un pedido en ruta también debe completarse después de transcurrir el tiempo de entrega
        const fechaInicio = Date.now() - duracionRecorrido - 1000
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { ...inicial, etapa: 2, estado: 'En camino', inicioRecorrido: fechaInicio }
        ]))
        const entrega = montar()
        expect(entrega.result.current.ordenes[0].etapa).toBe(3)
        expect(entrega.result.current.ordenes[0].estado).toBe('Entregado')
        expect(JSON.parse(localStorage.getItem('ordenesVolcan'))[0].fechaEntrega).toBeTruthy()
        entrega.unmount()

        // Un recorrido recién iniciado no debe marcarse como entregado antes de tiempo
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { ...inicial, etapa: 2, estado: 'En camino', inicioRecorrido: Date.now() }
        ]))
        const reciente = montar()
        expect(reciente.result.current.ordenes[0].etapa).toBe(2)
        act(() => fireEvent(window, new StorageEvent('storage', { key: 'carritoVolcan' })))
        expect(reciente.result.current.ordenes[0].estado).toBe('En camino')
        reciente.unmount()

        // Una orden antigua sin hora de salida recupera su despacho con hora persistida
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { ...inicial, etapa: 2, estado: 'En camino', inicioRecorrido: null }
        ]))
        const sinSalida = montar()
        expect(sinSalida.result.current.ordenes[0].etapa).toBe(2)
        expect(typeof sinSalida.result.current.ordenes[0].inicioRecorrido).toBe('number')
        expect(sinSalida.result.current.ordenes[0].estado).toBe('En camino')
        sinSalida.unmount()

        // Comprobación adicional: Un error de almacenamiento conserva los pedidos que ya estaban registrados
        localStorage.setItem('ordenesVolcan', JSON.stringify([inicial]))
        const sinEspacio = montar()
        const guardar = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new Error('No hay espacio para guardar el pedido')
        })
        try {
            let resultadoPedido
            let resultadoEstado
            act(() => {
                resultadoPedido = sinEspacio.result.current.confirmarPedido({
                    rut: '123456785', productos: [], total: 4500
                })
            })
            expect(resultadoPedido).toBeNull()
            expect(sinEspacio.result.current.ordenes).toHaveLength(1)
            act(() => {
                resultadoEstado = sinEspacio.result.current.cambiarEstado(
                    inicial.numero, 'Preparando pedido', 1
                )
            })
            expect(resultadoEstado).toBe(false)
            expect(sinEspacio.result.current.ordenes[0].etapa).toBe(0)
        } finally {
            guardar.mockRestore()
            sinEspacio.unmount()
        }
    })

    // Incorrecta: Ninguna operación debería inventar etapas fuera del ciclo de entrega establecido
    // Prueba corregida: Distinguir los estados desconocidos de los pedidos en preparación y rechazar cambios imposibles
    it('Incorrecta: Rechaza el estado de entrega imposible enviado a un pedido', () => {
        const { result } = montar()
        let aceptado = true
        act(() => {
            aceptado = result.current.cambiarEstado('GV-443921-590624', 'Teleportado', 99)
        })
        expect(aceptado).toBe(false)
        expect(result.current.ordenes[0].etapa).toBe(0)
    })
})
