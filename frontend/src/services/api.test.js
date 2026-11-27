import { afterEach, describe, expect, it, vi } from 'vitest'
import { solicitar } from './api'
import { limpiarFallos, fallosServicios } from './estadoServicios'

afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
    limpiarFallos()
})

describe('Comunicación con la API', () => {
    // Correcta: La API entrega datos y distingue una respuesta sin contenido
    it('Correcta: Consulta datos JSON y reconoce el estado 204', async () => {
        const productos = [{ id: 1 }]
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(productos), { status: 200 }))
            .mockResolvedValueOnce(new Response(null, { status: 204 }))
            .mockResolvedValueOnce(new Response(null, { status: 204 }))
            .mockResolvedValueOnce(new Response(null, { status: 204 }))
        vi.stubGlobal('fetch', fetchApi)

        expect(await solicitar('/productos')).toEqual(productos)
        expect(fetchApi).toHaveBeenCalledWith(`${import.meta.env.VITE_API_URL}/productos`, {
            method: 'GET', credentials: 'include', headers: {}
        })
        expect(await solicitar('/accesos/logout', 'POST')).toBeNull()
        expect(await solicitar('/productos')).toEqual([])
        expect(await solicitar('/carritos')).toEqual([])

        // Un visitante puede enviar un mensaje sin iniciar sesión
        fetchApi.mockResolvedValueOnce(new Response(JSON.stringify({ id: 1 }), { status: 201 }))
        await solicitar('/contactos', 'POST', { mensaje: 'Consulta' })
        expect(fetchApi.mock.calls[4][1].headers.Authorization).toBeUndefined()

        // El formulario de contacto es independiente de la sesión
        fetchApi.mockResolvedValueOnce(new Response(JSON.stringify({ id: 2 }), { status: 201 }))
        await solicitar('/contactos', 'POST', { mensaje: 'Consulta' })
        expect(fetchApi.mock.calls[5][1].headers.Authorization).toBeUndefined()

        // La consulta administrativa conserva la autenticación existente
        fetchApi.mockResolvedValueOnce(new Response(JSON.stringify([]), { status: 200 }))
        await solicitar('/contactos')
        expect(fetchApi.mock.calls[6][1].credentials).toBe('include')
        expect(fetchApi.mock.calls[6][1].headers.Authorization).toBeUndefined()
    })

    // Incorrecta: Una respuesta HTTP de error no debe tratarse como exitosa
    // Prueba corregida: Comprobar res.ok y notificar la falta de conexión sin datos simulados
    it('Incorrecta: Rechaza permisos insuficientes y fallas de conexión', async () => {
        const informar = vi.fn()
        window.addEventListener('estado-servicios', informar)
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(null, { status: 403 }))
            .mockRejectedValueOnce(new Error('Sin conexión'))
        vi.stubGlobal('fetch', fetchApi)

        try {
            await expect(solicitar('/productos/1', 'DELETE')).rejects.toMatchObject({ estado: 403, ruta: '/productos/1' })
            await expect(solicitar('/productos')).rejects.toMatchObject({ message: 'No se pudo conectar con el backend.', ruta: '/productos' })
            expect(informar).toHaveBeenCalledOnce()
            expect(fallosServicios.catalogo).toContain('/productos')
        } finally {
            window.removeEventListener('estado-servicios', informar)
        }
    })
    // Incorrecta: Un error de contacto no debe desmontar toda la tienda
    // Prueba corregida: Entregar el error HTTP al formulario que realizó la solicitud
    it('Incorrecta: Mantiene el error de contacto en la operación correspondiente', async () => {
        const informar = vi.fn()
        window.addEventListener('estado-servicios', informar)
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 503 })))

        try {
            await expect(solicitar('/contactos', 'POST', {})).rejects.toMatchObject({ estado: 503, ruta: '/contactos' })
            expect(informar).not.toHaveBeenCalled()
        } finally {
            window.removeEventListener('estado-servicios', informar)
        }
    })
})
