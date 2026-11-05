import { describe, expect, it } from 'vitest'
import { normalizarRut, validarRutConsulta, validarNumeroPedido } from './validacionesPedidos'
import { mostrarRegion, mostrarComuna } from './formatearUbicacion'
import { patenteAsignada } from './identificacionVehiculo'

describe('Consulta privada de pedidos', () => {
    // Correcta: Un RUT formateado debe normalizarse antes de consultar la orden
    it('Correcta: Normaliza RUT y rechaza identificadores de orden mal formados', () => {
        expect(normalizarRut('12.345.678-5')).toBe('123456785')
        expect(validarNumeroPedido('GV-684219-572361')).toBe('')
        expect(validarNumeroPedido('ORD-1')).not.toBe('')
    })

    // Incorrecta: El formato de un RUT no demuestra que su dígito verificador sea legítimo
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: No permite consultar con un RUT cuyo dígito verificador es incorrecto', () => {
        expect(validarRutConsulta('190110221')).not.toBe('')
        // Se recorren los motivos independientes de rechazo, no solo un error genérico.
        expect(validarRutConsulta('')).toBe('El RUT es obligatorio.')
        expect(validarRutConsulta('12.345.678-5')).toContain('sin puntos')
        expect(validarRutConsulta('123ABC')).toContain('solo permite')
        expect(validarRutConsulta('12K456785')).toContain('solo puede estar al final')
        expect(validarRutConsulta('123')).toContain('7 u 8 números')
        expect(validarRutConsulta('22581029K')).toBe('')
        expect(validarNumeroPedido('')).toContain('obligatorio')
        expect(validarNumeroPedido('GV-123-1')).toContain('formato')
        expect(validarNumeroPedido('gv-483126-751394')).toBe('')
        // Se comprueba la presentación con tildes y la recuperación de códigos antiguos.
        expect(mostrarRegion('nuble')).toBe('Región de Ñuble')
        expect(mostrarRegion('otra-region')).toBe('Otra-Region')
        expect(mostrarComuna('nuble', 'chillan')).toBe('Chillán')
        expect(mostrarComuna('desconocida', 'chillan')).toBe('Chillán')
        expect(mostrarComuna('nuble', 'villa-remota')).toBe('Villa-Remota')
        expect(mostrarComuna('nuble', ' CHILLÁN ')).toBe('Chillán')
        expect(mostrarComuna('nuble', '')).toBe('')
        expect(mostrarRegion(' REGIÓN DE ÑUBLE ')).toBe('Región de Ñuble')
        expect(mostrarRegion('')).toBe('')
        expect(patenteAsignada({ id: 1, vehiculo: 'LKTR-42' })).toBe('LKTR-42')
        expect(patenteAsignada({ id: 1, vehiculo: 'GV-07' })).toBe('LKTR-42')
        expect(patenteAsignada({ id: 2 })).toBe('PXDR-61')
        expect(patenteAsignada({ id: 0 })).toBe('LKTR-42')
    })
})
