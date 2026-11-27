import { describe, expect, it } from 'vitest'
import { puntosVolcan, resolverBusquedaVolcan, zonaPorComuna } from './sucursalesApi'
import { mostrarComuna, mostrarRegion } from '../utils/formatearUbicacion'

describe('Interpretación de direcciones y sucursales de despacho', () => {
    // Correcta: Una dirección exacta debe conservar el punto correcto aunque tenga tildes y tipo de calle
    it('Correcta: Resuelve domicilios registrados y rechaza numeraciones que no existen', () => {
        const punto = puntosVolcan.find(item => item.region === 'Región de Ñuble' && item.comuna === 'Chillán')
        const encontrado = resolverBusquedaVolcan(punto.referencia)
        expect(encontrado.puntoId).toBe(punto.id)
        expect(encontrado.zonaId).toBe(punto.zonaId)
        expect(resolverBusquedaVolcan('Calle Inexistente 989898, Chillán')).toBeNull()
        expect(zonaPorComuna['Chillán']).toBeDefined()
        expect(mostrarComuna('Región de Ñuble', 'Chillán')).toBe('Chillán')
        expect(mostrarComuna('Región del Biobío', 'Los Ángeles')).toBe('Los Ángeles')
        expect(mostrarRegion('Región de Ñuble')).toBe('Región de Ñuble')

        // Los códigos internos y los nombres visibles pueden llegar en formatos distintos.
        expect(mostrarRegion('Región de Ñuble')).toBe('Región de Ñuble')
        expect(mostrarRegion('region desconocida')).toBe('Region Desconocida')
        expect(mostrarComuna('Región de Ñuble', 'Concepción')).toBe('Concepción')
        expect(mostrarComuna('', 'Chillán')).toBe('Chillán')
        expect(mostrarComuna('region desconocida', 'localidad desconocida')).toBe('Localidad Desconocida')
        expect(mostrarComuna('', '')).toBe('')
    })

    // Incorrecta: Si el texto menciona comunas de regiones distintas, no se debe inventar un destino
    // Prueba corregida: Comprobar que la comuna pertenezca a la región y reiniciarla cuando cambie la selección
    it('Incorrecta: Rechaza búsquedas que combinan dos comunas incompatibles', () => {
        expect(resolverBusquedaVolcan('Chillán y Concepción')).toBeNull()
    })
})
