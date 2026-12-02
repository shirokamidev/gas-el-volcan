import { describe, expect, it, vi, afterEach } from 'vitest'
import { inicializarApi } from './inicializarApi'
import productos from './productosApi'
import { puntosVolcan } from './sucursalesApi'
import { cargarCarrito } from './almacenamientoCarrito'
import { fallosServicios, limpiarFallos } from './estadoServicios'

afterEach(() => {
    vi.unstubAllGlobals()
    limpiarFallos()
})

describe('Carga de datos del servidor', () => {
    // Correcta: La tienda utiliza las respuestas del backend
    it('Correcta: Recupera el catálogo desde la API', async () => {
        const catalogo = [{ id: 9, nombre: 'Producto de prueba' }]
        const logistica = { regionesVolcan: [], diccionarioComunas: {}, zonasVolcan: [], zonaPorComuna: {}, puntosVolcan: [], centroMapaVolcan: [], etapasDespacho: [], duracionRecorrido: 0 }
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(catalogo)))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(JSON.stringify(logistica)))
            .mockResolvedValueOnce(new Response(JSON.stringify({ blogs: [], detalles: {} })))
            .mockResolvedValueOnce(new Response(JSON.stringify({ etapasDespacho: [], duracionRecorrido: 0, costoDespacho: 0, codigoCupon: '', porcentajeCupon: 0 })))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(null, { status: 401 }))
        vi.stubGlobal('fetch', fetchApi)
        const carga = inicializarApi()

        expect(fetchApi).toHaveBeenCalledTimes(7)

        await carga

        expect(fetchApi).toHaveBeenCalledTimes(9)
        expect(productos).toEqual(catalogo)
    })

    // Incorrecta: La pérdida de conexión no debe dejar datos anteriores visibles
    // Prueba corregida: Registrar las secciones afectadas y limpiar los datos anteriores
    it('Incorrecta: Descarta los datos cuando el backend no responde', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Sin conexión')))
        await inicializarApi()
        expect(fallosServicios.catalogo).toBeTruthy()
        expect(fallosServicios.logistica).toBeTruthy()
        expect(productos).toEqual([])
        expect(puntosVolcan).toEqual([])
        expect(cargarCarrito()).toEqual([])
    })
    // Correcta: Una falla de logística no impide cargar el catálogo ni los blogs
    it('Correcta: Conserva las respuestas independientes si logística falla', async () => {
        const catalogo = [{ id: 9, nombre: 'Producto de prueba' }]
        vi.stubGlobal('fetch', vi.fn(async url => {
            if (url.endsWith('/logistica')) return new Response(null, { status: 500 })
            if (url.endsWith('/productos')) return new Response(JSON.stringify(catalogo))
            if (url.endsWith('/contenidos')) return new Response(JSON.stringify({ blogs: [], detalles: {} }))
            if (url.endsWith('/accesos/sesion')) return new Response(null, { status: 401 })
            if (url.endsWith('/pedidos/configuracion')) return new Response(JSON.stringify({ etapasDespacho: [], duracionRecorrido: 0, costoDespacho: 0, codigoCupon: '', porcentajeCupon: 0 }))
            return new Response(JSON.stringify([]))
        }))
        await inicializarApi()
        expect(productos).toEqual(catalogo)
        expect(fallosServicios.logistica).toContain('HTTP 500')
        expect(fallosServicios.catalogo).toBeUndefined()
        expect(fallosServicios.contenido).toBeUndefined()
        expect(fallosServicios.acceso).toBeUndefined()
    })
})
