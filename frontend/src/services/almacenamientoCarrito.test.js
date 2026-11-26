import { describe, expect, it, vi, afterEach } from 'vitest'
import { iniciarCarrito, cargarCarrito, guardarCarrito } from './almacenamientoCarrito'

afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
})

describe('Carrito persistido en el servidor', () => {
    // Correcta: Comprueba la respuesta esperada de la API
    it('Correcta: Recupera y actualiza el carrito mediante la API', async () => {
        localStorage.clear()
        const identificador = 'carrito-de-prueba'
        const inicial = [{ id: 7, cantidad: 2 }]
        const actualizado = [{ id: 7, cantidad: 4 }]
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(inicial), {
                headers: { 'X-Carrito-Id': identificador }
            }))
            .mockResolvedValueOnce(new Response(JSON.stringify(actualizado)))
        vi.stubGlobal('fetch', fetchApi)
        await iniciarCarrito()
        expect(cargarCarrito()).toEqual(inicial)
        expect(localStorage.getItem('volcan_carrito')).toBe(identificador)
        await guardarCarrito(actualizado)
        expect(cargarCarrito()).toEqual(actualizado)
        expect(fetchApi.mock.calls[1][1].headers['X-Carrito-Id']).toBe(identificador)
        expect(localStorage.length).toBe(1)
    })

    // Incorrecta: Una respuesta inesperada no debe alterar el estado
    // Prueba corregida: Verificar el resultado devuelto por la API
    it('Incorrecta: Rechaza la actualización cuando la API devuelve un conflicto', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 409 })))
        await expect(guardarCarrito([{ id: 7, cantidad: 999 }])).rejects.toMatchObject({ estado: 409 })
    })
})
