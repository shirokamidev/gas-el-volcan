import { describe, expect, it } from 'vitest'
import { cargarOrdenes, crearNumeroOrden, consultarOrden } from './almacenamientoOrdenes'

describe('Identificación y aislamiento de órdenes', () => {
    // Correcta: No revela pedidos cuando el RUT no coincide
    it('Correcta: No revela pedidos cuando el RUT no coincide', () => {
        const orden = { numero: 'GV-684219-572361', rut: '12.345.678-5' }
        expect(consultarOrden('gv-684219-572361', '123456785', [orden])).toEqual(orden)
        expect(consultarOrden('gv-684219-572361', '111111111', [orden])).toBeNull()
        expect(consultarOrden('GV-364304-869303', '123456785', [orden])).toBeNull()
        expect(consultarOrden('GV-684219-572361', '123456785', [])).toBeNull()

        const registros = [{ numero: 'GV-483126-751394' }, { numero: 'GV-582164-615891' }]
        const nuevo = crearNumeroOrden(registros)
        expect(nuevo).toMatch(/^GV-\d{6}-\d{6}$/)
        expect(registros.some(ordenExistente => ordenExistente.numero === nuevo)).toBe(false)
        expect(crearNumeroOrden([])).toMatch(/^GV-\d{6}-\d{6}$/)

        // Una orden inicial guardada con la numeración anterior se actualiza sin alterar otras compras.
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { id: 1, numero: 'GV-2026-1001', usuarioId: 3, correo: 'csoto.miranda@gmail.com', rut: '225810295', etapa: 0 },
            { id: 8, numero: 'GV-2026-1357', usuarioId: 8, rut: '123456785', etapa: 0 }
        ]))
        const cargadas = cargarOrdenes()
        expect(cargadas[0].numero).toBe('GV-684219-572361')
        expect(cargadas[0].rut).toBe('22581029K')
        expect(cargadas[0].vehiculo).toBe('LKTR-42')
        expect(cargadas[1].numero).toBe('GV-2026-1357')
        expect(cargadas[1].vehiculo).toBeUndefined()
        // Una patente ficticia antigua se sustituye sin reiniciar el reloj del recorrido.
        const inicio = Date.now() - 40000
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { id: 9, numero: 'GV-453817-761295', etapa: 2, inicioRecorrido: inicio, vehiculo: 'GV-10' }
        ]))
        const migradas = cargarOrdenes()
        expect(migradas[0].vehiculo).toMatch(/^[A-Z]{4}-\d{2}$/)
        expect(migradas[0].inicioRecorrido).toBe(inicio)
        // Si el registro heredado no tiene hora, se genera una sola vez.
        localStorage.setItem('ordenesVolcan', JSON.stringify([
            { id: 10, numero: 'GV-350145-223107', etapa: 2, vehiculo: 'ABCD-12' }
        ]))
        const sinInicio = cargarOrdenes()
        expect(sinInicio[0].inicioRecorrido).toBeGreaterThan(0)
        expect(sinInicio[0].vehiculo).toBe('ABCD-12')
        expect(cargarOrdenes()[0].inicioRecorrido).toBe(sinInicio[0].inicioRecorrido)
        localStorage.removeItem('ordenesVolcan')
    })

    // Incorrecta: Un registro nulo en almacenamiento puede interrumpir la creación de órdenes
    // Prueba corregida: Descartar las entradas corruptas antes de comprobar duplicados.
    it('Incorrecta: Ignora pedidos nulos al generar un folio único', () => {
        const registros = [null, { numero: 'GV-483126-751394' }]
        const nuevo = crearNumeroOrden(registros)
        expect(nuevo).toMatch(/^GV-\d{6}-\d{6}$/)
        expect(nuevo).not.toBe('GV-483126-751394')
    })
})
