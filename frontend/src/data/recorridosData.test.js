import { describe, expect, it, vi } from 'vitest'
import { obtenerExtremosRecorrido, solicitarRutaPorCalles, duracionRecorrido } from './recorridosData'
import { calcularRecorrido } from '../utils/calcularRecorrido'

describe('Duración y geometría de los despachos', () => {
    // Correcta: Selecciona la sucursal y procesa respuestas válidas y rechazadas del servicio de rutas
    it('Correcta: Selecciona la sucursal y procesa respuestas válidas y rechazadas del servicio de rutas', async () => {
        const ruta = [[-36.60, -72.10], [-36.61, -72.12]]
        const resultado = calcularRecorrido(ruta, 0.5)
        expect(resultado.posicion[0]).toBeLessThan(-36.60)
        expect(resultado.posicion[0]).toBeGreaterThan(-36.61)
        expect(duracionRecorrido).toBeGreaterThan(0)

        const nuble = obtenerExtremosRecorrido('chillan', 'nuble')
        const biobio = obtenerExtremosRecorrido('concepcion', 'biobio')
        expect(nuble.origen).toHaveLength(2)
        expect(nuble.destino).toEqual([-36.6164, -72.105])
        expect(biobio.destino).toEqual([-36.8088, -73.0415])
        expect(biobio.nombrePunto).not.toBe('')

        // Una comuna sin punto propio utiliza el sector de su región.
        const comunaNuble = obtenerExtremosRecorrido('comuna-antigua', 'nuble')
        const comunaBiobio = obtenerExtremosRecorrido('comuna-antigua', 'biobio')
        expect(comunaNuble.destino).toEqual(nuble.destino)
        expect(comunaBiobio.destino).toEqual(biobio.destino)
        expect(comunaNuble.nombrePunto).not.toBe('')

        // El servicio externo se simula para que la prueba no necesite internet
        const consultar = vi.spyOn(globalThis, 'fetch')
        try {
            consultar.mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    code: 'Ok',
                    routes: [{ geometry: { coordinates: [[-72.10, -36.60], [-72.12, -36.61]] } }]
                })
            })
            const recorrido = await solicitarRutaPorCalles(ruta[0], ruta[1])
            expect(recorrido).toEqual(ruta)
            expect(consultar).toHaveBeenCalledTimes(1)

            consultar.mockResolvedValueOnce({ ok: false })
            await expect(solicitarRutaPorCalles(ruta[0], ruta[1]))
                .rejects.toThrow('Servicio de rutas temporalmente no disponible')

            consultar.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ code: 'NoRoute', routes: [] })
            })
            await expect(solicitarRutaPorCalles(ruta[0], ruta[1]))
                .rejects.toThrow('No se encontró un trayecto por calles')

            consultar.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ code: 'Ok', routes: [{ geometry: { coordinates: [[-72.10, -36.60]] } }] })
            })
            await expect(solicitarRutaPorCalles(ruta[0], ruta[1]))
                .rejects.toThrow('El recorrido no contiene suficientes puntos')

            consultar.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ code: 'Ok', routes: [{ geometry: { coordinates: null } }] })
            })
            await expect(solicitarRutaPorCalles(ruta[0], ruta[1]))
                .rejects.toThrow('El recorrido no contiene suficientes puntos')

            consultar.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ code: 'Ok', routes: null })
            })
            await expect(solicitarRutaPorCalles(ruta[0], ruta[1]))
                .rejects.toThrow('No se encontró un trayecto por calles')
        } finally {
            consultar.mockRestore()
        }
    })

    // Incorrecta: Un error TypeError por datos nulos no es un rechazo controlado
    // Prueba corregida: Verificar la región solicitada y evitar mostrar una ubicación de despacho inventada
    it('Incorrecta: No asigna un destino falso ni falla accidentalmente ante una región desconocida', () => {
        let extremos
        try {
            extremos = obtenerExtremosRecorrido('comuna-desconocida', 'atacama')
        } catch (error) {
            expect(error).toBeInstanceOf(Error)
            expect(error).not.toBeInstanceOf(TypeError)
            expect(error.message).toMatch(/comuna|región|destino|zona|despacho/i)
            return
        }
        const rechazado = extremos === null || extremos === undefined ||
            extremos.valido === false || Boolean(extremos.error)
        expect(rechazado).toBe(true)
    })
})
