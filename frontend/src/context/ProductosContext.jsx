import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { cargarProductos, guardarArreglo } from '../services/almacenamientoDatos'

const ProductosContext = createContext(null)

// Inventario de la tienda
export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState(cargarProductos)

    const actualizarProductos = useCallback(datos => {
        // Control de inventario
        if (!Array.isArray(datos)) return false
        if (datos.some(item => !item || !Number.isSafeInteger(Number(item.stock)) || Number(item.stock) < 0)) return false
        if (datos.some(item => !Number.isFinite(Number(item.precioResidencial)) || Number(item.precioResidencial) < 0)) return false
        if (datos.some(item => !Number.isFinite(Number(item.precioComercial)) || Number(item.precioComercial) < 0)) return false
        if (!guardarArreglo('productosVolcan', datos)) return false
        setProductos(datos)
        return true
    }, [])

    const guardarProducto = useCallback(producto => {
        if (!producto || !producto.codigo) return false
        const codigo = String(producto.codigo).replace(/\s/g, '').toUpperCase()
        if (productos.some(item => item.id !== producto.id && String(item.codigo).replace(/\s/g, '').toUpperCase() === codigo)) return false
        const actual = productos.find(item => item.id === producto.id)
        let resultado = [...productos, producto]
        if (actual) resultado = productos.map(item => {
            if (item.id === producto.id) return producto
            return item
        })
        return actualizarProductos(resultado)
    }, [productos, actualizarProductos])

    const eliminarProducto = useCallback(id => {
        return actualizarProductos(productos.filter(item => item.id !== id))
    }, [productos, actualizarProductos])

    const valor = useMemo(() => ({ productos, guardarProducto, eliminarProducto, actualizarProductos }), [productos, guardarProducto, eliminarProducto, actualizarProductos])
    return <ProductosContext.Provider value={valor}>{children}</ProductosContext.Provider>
}

export function useProductos() {
    const contexto = useContext(ProductosContext)
    if (!contexto) throw new Error('La vista necesita ProductosProvider')
    return contexto
}
