import ordenesData from '../data/ordenesData'
import { leerArreglo, guardarArreglo } from './almacenamientoDatos'
import { normalizarRut } from '../utils/validacionesPedidos'
import { patenteAsignada } from '../utils/identificacionVehiculo'

const claveOrdenes = 'ordenesVolcan'

// Conserva los pedidos generados y permite partir de una orden de ejemplo
export function cargarOrdenes() {
    const ordenes = leerArreglo(claveOrdenes, ordenesData)
    let requiereActualizar = false
    const normalizadas = ordenes.map(orden => {
        let actualizada = orden
        // Actualiza solo el pedido inicial de Camila guardado por versiones anteriores.
        if (orden.id === 1 && orden.usuarioId === 3 && orden.correo === 'csoto.miranda@gmail.com') {
            let rut = actualizada.rut
            let numero = actualizada.numero
            if (rut === '225810295') rut = '22581029K'
            if (numero === 'GV-2026-1001' && !ordenes.some(otra => otra !== orden && otra.numero === 'GV-684219-572361')) {
                numero = 'GV-684219-572361'
            }
            if (actualizada.vehiculo !== patenteAsignada(actualizada)) actualizada = { ...actualizada, vehiculo: patenteAsignada(actualizada) }
            if (rut !== actualizada.rut || numero !== actualizada.numero || actualizada !== orden) {
                actualizada = { ...actualizada, rut, numero }
                requiereActualizar = true
            }
        }
        // Migrar los identificadores antiguos sin modificar los repartos reales.
        if (actualizada.vehiculo && /^GV-\d{2}$/.test(actualizada.vehiculo)) {
            actualizada = { ...actualizada, vehiculo: patenteAsignada(actualizada) }
            requiereActualizar = true
        }
        // Un reparto antiguo sin hora de inicio comienza al restaurar el registro.
        if (actualizada.etapa === 2 && !actualizada.inicioRecorrido) {
            actualizada = { ...actualizada, inicioRecorrido: Date.now() }
            requiereActualizar = true
        }
        return actualizada
    })
    if (requiereActualizar) guardarOrdenes(normalizadas)
    return normalizadas
}

export function guardarOrdenes(datos) {
    return guardarArreglo(claveOrdenes, datos)
}

export function consultarOrden(numero, rut, ordenes) {
    const identificador = String(numero || '').trim().toUpperCase()
    const documento = normalizarRut(rut)
    return ordenes.find(orden => orden.numero.toUpperCase() === identificador && normalizarRut(orden.rut) === documento) || null
}

function seisDigitosAleatorios() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const valores = new Uint32Array(1)
        crypto.getRandomValues(valores)
        return String(100000 + (valores[0] % 900000))
    }
    return String(100000 + Math.floor(Math.random() * 900000))
}

export function crearNumeroOrden(ordenes) {
    const registrados = new Set(ordenes.filter(Boolean).map(orden => String(orden.numero || '').toUpperCase()))
    for (let intento = 0; intento < 100; intento += 1) {
        const candidato = `GV-${seisDigitosAleatorios()}-${seisDigitosAleatorios()}`
        if (!registrados.has(candidato)) return candidato
    }
    throw new Error('No fue posible generar un número de pedido único.')
}
