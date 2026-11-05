import { describe, expect, it } from 'vitest'
import { calcularRecorrido } from './calcularRecorrido'

describe('calcularRecorrido', () => {
    // Correcta: Interpola un trayecto local respetando origen y destino
    it('Correcta: Interpola un trayecto local respetando origen y destino', () => {
        const ruta = [[-36.6, -72.1], [-36.61, -72.09]]
        const inicio = calcularRecorrido(ruta, 0)
        const final = calcularRecorrido(ruta, 1)
        expect(inicio.posicion).toEqual(ruta[0])
        expect(final.posicion).toEqual(ruta[1])
        expect(final.visitados).toEqual(ruta)
        expect(calcularRecorrido(ruta, -2).posicion).toEqual(ruta[0])
        expect(calcularRecorrido(ruta, 5).posicion).toEqual(ruta[1])
        expect(calcularRecorrido([ruta[0]], 0.5).posicion).toEqual(ruta[0])
        expect(calcularRecorrido([], 0.5)).toEqual({ posicion: null, visitados: [] })
    })

    // Incorrecta: Rechazar la ruta devolviendo null es válido; propagar NaN nunca lo es
    // Prueba corregida: Rechazar trayectos dañados y verificar cada coordenada antes de interpolar la ruta
    it('Incorrecta: Rechaza controladamente una ruta corrupta o entrega geometría íntegramente finita', () => {
        const resultado = calcularRecorrido([[-36.6, -72.1], [NaN, -72.09]], 0.6)
        expect(resultado).toBeDefined()
        if (resultado === null || resultado.posicion === null) {
            expect(resultado === null || Array.isArray(resultado.visitados)).toBe(true)
            return
        }
        expect(Array.isArray(resultado.posicion)).toBe(true)
        expect(resultado.posicion).toHaveLength(2)
        expect(resultado.posicion.every(Number.isFinite)).toBe(true)
        expect(Array.isArray(resultado.visitados)).toBe(true)
        expect(resultado.visitados.every(punto => Array.isArray(punto) && punto.length === 2 && punto.every(Number.isFinite))).toBe(true)
    })
})
