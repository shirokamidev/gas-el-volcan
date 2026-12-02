import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useProductos } from './ProductosContext'
import { cargarOrdenes } from '../services/almacenamientoOrdenes'
import { solicitar } from '../services/api'
import { establecerDatos } from '../services/ordenesApi'

const OrdenesContext = createContext(null)

export function OrdenesProvider({ children }) {
    const { usuarioActual } = useAuth()
    const { recargarProductos } = useProductos()
    const [ordenes, setOrdenes] = useState(cargarOrdenes)
    const consultando = useRef(false)
    const sesionActual = useRef(usuarioActual)
    sesionActual.current = usuarioActual

    const cargar = useCallback(async () => {
        if (!usuarioActual) {
            setOrdenes([])
            return
        }
        if (consultando.current) {
            return
        }
        consultando.current = true
        try {
            const datos = await solicitar('/pedidos')
            if (sesionActual.current !== usuarioActual) {
                return
            }
            establecerDatos(datos)
            setOrdenes(datos)
        } catch (error) {
            if (sesionActual.current === usuarioActual) setOrdenes([])
        } finally {
            consultando.current = false
        }
    }, [usuarioActual])

    useEffect(() => {
        setOrdenes(cargarOrdenes())
        cargar()
        const intervalo = window.setInterval(cargar, 5000)
        return () => window.clearInterval(intervalo)
    }, [cargar])

    const confirmarPedido = useCallback(async datos => {
        try {
            const pedido = await solicitar('/pedidos', 'POST', datos)
            setOrdenes(actuales => [pedido, ...actuales])
            await recargarProductos().catch(() => {})
            return pedido
        } catch (error) {
            return null
        }
    }, [recargarProductos])

    const cambiarEstado = useCallback(async (idPedido, estado, etapa) => {
        try {
            const pedido = await solicitar(`/pedidos/${idPedido}/estado`, 'PUT', { etapa })
            setOrdenes(actuales => actuales.map(orden => {
                if (orden.id === idPedido) {
                    return pedido
                }
                return orden
            }))
            return true
        } catch (error) {
            return false
        }
    }, [])

    const valor = useMemo(() => ({ ordenes, confirmarPedido, cambiarEstado }), [ordenes, confirmarPedido, cambiarEstado])
    return <OrdenesContext.Provider value={valor}>{children}</OrdenesContext.Provider>
}

export function useOrdenes() {
    const contexto = useContext(OrdenesContext)
    if (!contexto) throw new Error('La vista necesita OrdenesProvider')
    return contexto
}
