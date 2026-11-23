import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { cargarProductos } from '../services/almacenamientoDatos'
import { solicitar } from '../services/api'
import { establecerDatos } from '../services/productosApi'

const ProductosContext = createContext(null)

export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState(cargarProductos)

    const recargarProductos = useCallback(async () => {
        const datos = await solicitar('/productos')
        establecerDatos(datos)
        setProductos(datos)
    }, [])

    const guardarProducto = useCallback(async (producto, alFallar) => {
        try {
            const actual = productos.find(item => item.id === producto.id)
            if (actual) await solicitar(`/productos/${producto.id}`, 'PUT', producto)
            else await solicitar('/productos', 'POST', producto)
            await recargarProductos()
            return true
        } catch (error) {
            if (alFallar) {
                alFallar(error.message)
            }
            return false
        }
    }, [productos, recargarProductos])

    const eliminarProducto = useCallback(async id => {
        try {
            await solicitar(`/productos/${id}`, 'DELETE')
            await recargarProductos()
            return true
        } catch (error) {
            return false
        }
    }, [recargarProductos])

    const valor = useMemo(() => ({ productos, guardarProducto, eliminarProducto, recargarProductos }), [productos, guardarProducto, eliminarProducto, recargarProductos])
    return <ProductosContext.Provider value={valor}>{children}</ProductosContext.Provider>
}

export function useProductos() {
    const contexto = useContext(ProductosContext)
    if (!contexto) throw new Error('La vista necesita ProductosProvider')
    return contexto
}
