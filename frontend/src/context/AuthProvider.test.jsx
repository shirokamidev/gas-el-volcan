import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import AuthProvider from './AuthProvider'
import { useAuth } from '../hooks/useAuth'
import { limpiarSesionServidor, cargarSesionServidor } from '../services/inicializarApi'

const cliente = {
    id: 87,
    rut: '123456785',
    nombre: 'Elena',
    apellidoPaterno: 'Rojas',
    correo: 'elena.rojas@gmail.com',
    rol: 'cliente'
}

function montarSesion() {
    return renderHook(() => useAuth(), { wrapper: AuthProvider })
}

describe('Autenticación mediante la API REST', () => {
    beforeEach(() => {
        limpiarSesionServidor()
        sessionStorage.clear()
        localStorage.clear()
    })

    afterEach(() => {
        limpiarSesionServidor()
        vi.unstubAllGlobals()
        vi.useRealTimers()
    })

    // Correcta: Comprueba la respuesta esperada de la API
    it('Correcta: Inicia sesión, consulta el perfil y cierra la sesión sin guardar credenciales en el navegador', async () => {
        vi.useFakeTimers()
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(null, { status: 204 }))
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(null, { status: 204 }))
        vi.stubGlobal('fetch', fetchApi)
        let { result, unmount } = montarSesion()

        await act(async () => {
            const respuesta = await result.current.iniciarSesion(cliente.correo, 'clave123')
            expect(respuesta.exito).toBe(true)
        })
        expect(result.current.usuarioActual).toEqual(cliente)
        expect(fetchApi.mock.calls[1][1].credentials).toBe('include')
        expect(fetchApi.mock.calls[1][1].headers.Authorization).toBeUndefined()
        expect(localStorage.length).toBe(0)
        expect(sessionStorage.length).toBe(0)

        // Simula una recarga: se pierde la memoria y se recupera la sesión desde la API
        unmount()
        limpiarSesionServidor()
        await cargarSesionServidor()
        const sesionRecuperada = montarSesion()
        result = sesionRecuperada.result
        expect(result.current.usuarioActual).toEqual(cliente)
        expect(fetchApi.mock.calls[3][1].credentials).toBe('include')

        // La actividad del usuario renueva el plazo en el servidor
        await act(async () => {
            window.dispatchEvent(new Event('click'))
            await vi.advanceTimersByTimeAsync(15000)
        })
        expect(fetchApi.mock.calls[5][1].method).toBe('PUT')

        // Una comprobación sin actividad no renueva la sesión
        await act(async () => {
            await vi.advanceTimersByTimeAsync(15000)
        })
        expect(fetchApi.mock.calls[6][1].method).toBe('GET')

        await act(async () => {
            expect(await result.current.cerrarSesion()).toBe(true)
        })
        expect(result.current.usuarioActual).toBeNull()
    })

    // Incorrecta: Una sesión inválida o vencida no debe conservar el perfil
    // Prueba corregida: Verificar el resultado devuelto por la API
    it('Incorrecta: Rechaza credenciales incorrectas y cierra una sesión vencida', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 401 })))
        const { result } = montarSesion()
        await act(async () => {
            const respuesta = await result.current.iniciarSesion(cliente.correo, 'incorrecta')
            expect(respuesta.exito).toBe(false)
        })
        expect(result.current.usuarioActual).toBeNull()

        // Una sesión vencida tampoco debe conservar el perfil en memoria
        vi.useFakeTimers()
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(JSON.stringify(cliente)))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(null, { status: 401 }))
        vi.stubGlobal('fetch', fetchApi)

        await act(async () => {
            await result.current.iniciarSesion(cliente.correo, 'clave123')
        })
        expect(result.current.usuarioActual).toEqual(cliente)

        await act(async () => {
            await vi.advanceTimersByTimeAsync(15000)
        })
        expect(fetchApi.mock.calls[3][1].method).toBe('GET')
        expect(result.current.usuarioActual).toBeNull()
    })
})
