import { createContext, useState, useEffect, useContext, useMemo } from 'react'
import { useProductos } from './ProductosContext'
import { agregarProducto, restarUnidad, sumarUnidad, eliminarProducto } from '../utils/operacionesCarrito'
import { cargarCarrito, guardarCarrito } from '../services/almacenamientoCarrito'
import { obtenerPrecioVenta } from '../utils/preciosOfertas'

const CarritoContext = createContext(null)

export function useCarrito() {
    return useContext(CarritoContext)
}

// Carrito e inventario
export function CarritoProvider({ children }) {
    const { productos } = useProductos()
    const [carritoGuardado, setCarrito] = useState(cargarCarrito)
    const carrito = useMemo(() => carritoGuardado.map(item => {
        const producto = productos.find(actual => actual.id === item.id)
        if (!producto) return null
        if (producto.stock < 1) return null
        const cantidad = Math.min(item.cantidad, producto.stock)
        return { ...producto, cantidad, precioUnitarioVenta: obtenerPrecioVenta(producto) }
    }).filter(Boolean), [carritoGuardado, productos])

    useEffect(() => {
        guardarCarrito(carrito)
    }, [carrito])

    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0)

    function agregarAlCarrito(idProducto, cantidadAgregada = 1) {
        const producto = productos.find(item => item.id === idProducto)
        if (!producto || producto.stock < 1) return
        const solicitada = Math.min(Math.max(1, cantidadAgregada), producto.stock)
        setCarrito(actual => agregarProducto(actual, producto, solicitada, idProducto))
        window.alert(`${producto.nombre} agregado al carrito exitosamente.`)
    }

    function restarCantidad(idProducto) {
        setCarrito(actual => restarUnidad(actual, idProducto))
    }

    function sumarCantidad(idProducto) {
        const producto = productos.find(item => item.id === idProducto)
        if (!producto) return

        setCarrito(actual => {
            const actualizado = actual.map(item => {
                if (item.id === idProducto) {
                    return { ...item, stock: producto.stock }
                }
                return item
            })
            return sumarUnidad(actualizado, idProducto)
        })
    }

    function eliminarDelCarrito(idProducto) {
        setCarrito(actual => eliminarProducto(actual, idProducto))
    }

    function vaciarCarrito() {
        setCarrito([])
    }

    return <CarritoContext.Provider value={{ carrito, totalItems, agregarAlCarrito, restarCantidad, sumarCantidad, eliminarDelCarrito, vaciarCarrito }}>{children}</CarritoContext.Provider>
}
