import { createContext, useState, useContext, useMemo, useRef } from 'react'
import { useProductos } from './ProductosContext'
import { agregarProducto, restarUnidad, sumarUnidad, eliminarProducto } from '../utils/operacionesCarrito'
import { cargarCarrito, guardarCarrito } from '../services/almacenamientoCarrito'
import { obtenerPrecioVenta } from '../utils/preciosOfertas'

const CarritoContext = createContext(null)

export function useCarrito() {
    return useContext(CarritoContext)
}

export function CarritoProvider({ children }) {
    const { productos } = useProductos()
    const [carritoGuardado, setCarrito] = useState(cargarCarrito)
    const guardado = useRef(carritoGuardado)
    const cola = useRef(Promise.resolve())

    function completar(items) {
        return items.map(item => {
            const producto = productos.find(actual => actual.id === item.id)
            if (!producto || producto.stock < 1 || !Number.isInteger(item.cantidad) || item.cantidad < 1) return null
            return { ...producto, cantidad: Math.min(item.cantidad, producto.stock), precioUnitarioVenta: obtenerPrecioVenta(producto) }
        }).filter(Boolean)
    }

    const carrito = useMemo(() => completar(carritoGuardado), [carritoGuardado, productos])
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0)

    function modificar(operacion) {
        cola.current = cola.current.then(async () => {
            try {
                const datos = operacion(completar(guardado.current))
                guardado.current = await guardarCarrito(datos)
                setCarrito(guardado.current)
                return true
            } catch (error) {
                window.alert('No se pudo actualizar el carrito. Revisa el stock o la conexión.')
                return false
            }
        })
        return cola.current
    }

    async function agregarAlCarrito(idProducto, cantidadAgregada = 1) {
        const producto = productos.find(item => item.id === idProducto)
        if (!producto || producto.stock < 1) return
        const solicitada = Math.min(Math.max(1, cantidadAgregada), producto.stock)
        const exito = await modificar(actual => agregarProducto(actual, producto, solicitada, idProducto))
        if (exito) window.alert(`${producto.nombre} agregado al carrito exitosamente.`)
    }

    function restarCantidad(idProducto) {
        return modificar(actual => restarUnidad(actual, idProducto))
    }

    function sumarCantidad(idProducto) {
        return modificar(actual => sumarUnidad(actual, idProducto))
    }

    function eliminarDelCarrito(idProducto) {
        return modificar(actual => eliminarProducto(actual, idProducto))
    }

    function vaciarCarrito() {
        return modificar(() => [])
    }

    return <CarritoContext.Provider value={{ carrito, totalItems, agregarAlCarrito, restarCantidad, sumarCantidad, eliminarDelCarrito, vaciarCarrito }}>{children}</CarritoContext.Provider>
}
