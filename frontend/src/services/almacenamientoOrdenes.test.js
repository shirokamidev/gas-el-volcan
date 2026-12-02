import { describe, expect, it, vi, afterEach } from 'vitest'
import { consultarOrden } from './almacenamientoOrdenes'

afterEach(() => vi.unstubAllGlobals())

describe('Consulta de pedidos', () => {
    // Correcta: Comprueba la respuesta esperada de la API
    it('Correcta: Consulta el pedido por número y RUT mediante POST', async () => {
        const pedido = { numero: 'GV-684219-572361', rut: '123456785' }
        const fetchApi = vi.fn().mockResolvedValue(new Response(JSON.stringify(pedido)))
        vi.stubGlobal('fetch', fetchApi)
        expect(await consultarOrden(pedido.numero, pedido.rut)).toEqual(pedido)
        expect(fetchApi).toHaveBeenCalledWith(`${import.meta.env.VITE_API_URL}/pedidos/rastreo`, {
            method: 'POST', credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pedido)
        })
    })

    // Incorrecta: Una respuesta inesperada no debe alterar el estado
    // Prueba corregida: Verificar el resultado devuelto por la API
    it('Incorrecta: No muestra datos cuando la API rechaza el rastreo', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 404 })))
        expect(await consultarOrden('GV-684219-572361', '111111111')).toBeNull()
    })
})
