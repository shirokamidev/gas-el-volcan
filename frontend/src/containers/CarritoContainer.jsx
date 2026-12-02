import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCarrito } from '../context/CarritoContext'
import CarritoContenido from '../components/organisms/CarritoContenido'
import { obtenerLimiteCritico } from '../services/almacenamientoDatos'
import { validarCupon } from '../utils/validarCupon'
import { codigoCupon } from '../services/ventaApi'

// Cálculo del total y acciones del carrito
function CarritoContainer() {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const formularioCupon = useRef(null)
    const { usuarioActual } = useAuth()
    const { carrito, sumarCantidad, restarCantidad, eliminarDelCarrito, vaciarCarrito } = useCarrito()
    const [cupon, setCupon] = useState('')
    const [descuento, setDescuento] = useState(0)
    const [mensajeCupon, setMensajeCupon] = useState('')

    // El aviso del cupón se cierra al salir del formulario o cambiar de vista
    useEffect(() => {
        setMensajeCupon('')
    }, [pathname])

    useEffect(() => {
        function cerrarAviso(evento) {
            if (formularioCupon.current && !formularioCupon.current.contains(evento.target)) {
                setMensajeCupon('')
            }
        }
        document.addEventListener('pointerdown', cerrarAviso)
        return () => document.removeEventListener('pointerdown', cerrarAviso)
    }, [])
    const carritoVista = carrito.map(item => {
        let mensajeStock = `${item.stock} disponibles`
        const alerta = item.stock <= obtenerLimiteCritico(item)
        if (alerta) mensajeStock = `¡Últimas ${item.stock} unidades!`
        if (item.stock === 0) mensajeStock = 'Sin stock'
        return { ...item, mensajeStock, alertaStock: alerta }
    })
    // Los datos recuperados deben tener cantidades y precios válidos antes de confirmar una compra.
    const compraValida = carrito.length > 0 && carrito.every(item =>
        item && Number.isSafeInteger(item.cantidad) && item.cantidad > 0 &&
        Number.isFinite(item.precioUnitarioVenta) && item.precioUnitarioVenta > 0 &&
        Number.isSafeInteger(item.stock) && item.stock >= item.cantidad
    )
    const subtotal = carrito.reduce((acumulado, item) => {
        if (!item || !Number.isSafeInteger(item.cantidad) || item.cantidad < 1) return acumulado
        if (!Number.isFinite(item.precioUnitarioVenta) || item.precioUnitarioVenta <= 0) return acumulado
        return acumulado + item.precioUnitarioVenta * item.cantidad
    }, 0)
    const total = Math.round(subtotal * (100 - descuento) / 100)

    function aplicarCupon(evento) {
        evento.preventDefault()
        const resultado = validarCupon(cupon)
        setDescuento(resultado.descuento * 100)
        setMensajeCupon(resultado.mensaje)
    }

    function vaciar() {
        if (window.confirm('¿Quieres vaciar el carrito de compras?')) vaciarCarrito()
    }

    function continuar() {
        if (!compraValida) {
            setMensajeCupon('Revisa las cantidades y los precios antes de continuar.')
            return
        }
        let cuponAplicado = ''
        if (descuento > 0) {
            cuponAplicado = codigoCupon
        }
        if (!usuarioActual) {
            navigate('/login', { state: { mensaje: 'Inicia sesión para confirmar tu pedido.', destino: '/checkout', cuponAplicado } })
            return
        }
        navigate('/checkout', { state: { cuponAplicado } })
    }

    return (
        <CarritoContenido
            carrito={carritoVista}
            subtotal={subtotal}
            total={total}
            descuento={descuento}
            cupon={cupon}
            setCupon={setCupon}
            mensajeCupon={mensajeCupon}
            formularioCupon={formularioCupon}
            aplicarCupon={aplicarCupon}
            sumar={sumarCantidad}
            restar={restarCantidad}
            eliminar={eliminarDelCarrito}
            vaciar={vaciar}
            continuar={continuar}
            compraValida={compraValida}
        />
    )
}
export default CarritoContainer
