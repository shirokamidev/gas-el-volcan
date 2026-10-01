import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { cargarOrdenes, crearNumeroOrden, guardarOrdenes } from '../services/almacenamientoOrdenes'
import { duracionRecorrido } from '../data/recorridosData'
import { patenteAsignada } from '../utils/identificacionVehiculo'

const OrdenesContext = createContext(null)

// Pedidos de clientes y administración
export function OrdenesProvider({ children }) {
    const [ordenes, setOrdenes] = useState(cargarOrdenes)

    const confirmarPedido = useCallback(datos => {
        const numero = crearNumeroOrden(ordenes)
        const pedido = { ...datos, id: Math.max(0, ...ordenes.map(orden => orden.id)) + 1, numero, fecha: new Date().toISOString(), estado: 'Pedido recibido', etapa: 0, inicioRecorrido: null }
        const actualizadas = [pedido, ...ordenes]
        if (!guardarOrdenes(actualizadas)) return null
        setOrdenes(actualizadas)
        return pedido
    }, [ordenes])

    const cambiarEstado = useCallback((numero, estado, etapa) => {
        const estadosPermitidos = ['Pedido recibido', 'Preparando pedido', 'En camino', 'Entregado']
        if (!Number.isSafeInteger(etapa) || etapa < 0 || etapa >= estadosPermitidos.length || estadosPermitidos[etapa] !== estado) return false
        const actualizadas = ordenes.map(orden => {
            if (orden.numero !== numero) return orden
            let inicioRecorrido = null
            let vehiculo = orden.vehiculo
            if (etapa === 2) {
                inicioRecorrido = orden.inicioRecorrido || Date.now()
                if (!vehiculo || /^GV-\d{2}$/.test(vehiculo)) vehiculo = patenteAsignada(orden)
            }
            return { ...orden, estado, etapa, inicioRecorrido, vehiculo }
        })
        if (!guardarOrdenes(actualizadas)) return false
        setOrdenes(actualizadas)
        return true
    }, [ordenes])

    // Sincroniza cambios hechos desde la administración en otra pestaña
    useEffect(() => {
        function sincronizar(evento) {
            if (evento.key !== 'ordenesVolcan') return
            setOrdenes(cargarOrdenes())
        }
        window.addEventListener('storage', sincronizar)
        return () => window.removeEventListener('storage', sincronizar)
    }, [])

    // Actualización automática de los pedidos en camino
    useEffect(() => {
        function revisarEntregas() {
            setOrdenes(actuales => {
                let hayCambios = false
                const nuevas = actuales.map(orden => {
                    if (orden.etapa !== 2 || !orden.inicioRecorrido) return orden
                    if (Date.now() - orden.inicioRecorrido < duracionRecorrido) return orden
                    hayCambios = true
                    return { ...orden, etapa: 3, estado: 'Entregado', fechaEntrega: new Date().toISOString() }
                })
                if (!hayCambios) return actuales
                if (!guardarOrdenes(nuevas)) return actuales
                return nuevas
            })
        }
        revisarEntregas()
        const intervalo = window.setInterval(revisarEntregas, 1000)
        return () => window.clearInterval(intervalo)
    }, [])

    const valor = useMemo(() => ({ ordenes, confirmarPedido, cambiarEstado }), [ordenes, confirmarPedido, cambiarEstado])
    return <OrdenesContext.Provider value={valor}>{children}</OrdenesContext.Provider>
}

export function useOrdenes() {
    const contexto = useContext(OrdenesContext)
    if (!contexto) throw new Error('La vista necesita OrdenesProvider')
    return contexto
}
