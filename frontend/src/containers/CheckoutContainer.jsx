import { useLocation, useNavigate } from 'react-router-dom'
import CheckoutContenido from '../components/organisms/CheckoutContenido'
import { useRef, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useCarrito } from '../context/CarritoContext'
import { useProductos } from '../context/ProductosContext'
import { useOrdenes } from '../context/OrdenesContext'
import { diccionarioComunas, regionesVolcan } from '../services/sucursalesApi'
import { normalizarRut } from '../utils/validacionesPedidos'
import { validarCheckout } from '../utils/validacionesCheckout'
import { obtenerPrecioVenta } from '../utils/preciosOfertas'
import { validarCupon } from '../utils/validarCupon'
import { costoDespacho, metodosPago } from '../services/ventaApi'

// Datos de la compra y registro del pedido
function CheckoutContainer() {
    const { usuarioActual } = useAuth()
    const { carrito, vaciarCarrito } = useCarrito()
    const { productos } = useProductos()
    const { confirmarPedido } = useOrdenes()
    const navigate = useNavigate()
    const ubicacion = useLocation()
    let medioInicial = ''
    if (metodosPago.length > 0) {
        medioInicial = metodosPago[0].nombre
    }
    const [datos, setDatos] = useState({ nombre: `${usuarioActual.nombre} ${usuarioActual.apellidoPaterno}`, telefono: usuarioActual.telefono || '', region: usuarioActual.region || '', comuna: usuarioActual.comuna || '', direccion: usuarioActual.direccion || '', referencia: '', medioPago: medioInicial })
    const direccionGuardada = {
        region: usuarioActual.region || '',
        comuna: usuarioActual.comuna || '',
        direccion: usuarioActual.direccion || ''
    }
    const [usarOtraDireccion, setUsarOtraDireccion] = useState(!direccionGuardada.direccion)
    const [direccionAlternativa, setDireccionAlternativa] = useState({
        region: direccionGuardada.region,
        comuna: direccionGuardada.comuna,
        direccion: '',
        referencia: ''
    })
    const procesando = useRef(false)
    const [mensaje, setMensaje] = useState('')
    const [errores, setErrores] = useState({})
    const [aceptado, setAceptado] = useState(false)
    const comunas = diccionarioComunas[datos.region] || []
    let cuponAplicado = ''
    if (ubicacion.state) {
        cuponAplicado = ubicacion.state.cuponAplicado
    }
    const descuento = validarCupon(cuponAplicado).descuento * 100
    const subtotal = carrito.reduce((total, item) => total + item.precioUnitarioVenta * item.cantidad, 0)
    const despacho = costoDespacho
    const total = Math.round(subtotal * (100 - descuento) / 100) + despacho

    function cambiarCampo(campo, valor) {
        const nuevos = { ...datos, [campo]: valor }
        if (campo === 'region') nuevos.comuna = ''
        setDatos(nuevos)
        if (usarOtraDireccion && ['region', 'comuna', 'direccion', 'referencia'].includes(campo)) {
            setDireccionAlternativa(actual => ({ ...actual, [campo]: valor, comuna: nuevos.comuna }))
        }
        const resultado = validarCheckout(nuevos, aceptado)
        setErrores(actual => ({ ...actual, [campo]: resultado[campo] }))
        if (campo === 'region') setErrores(actual => ({ ...actual, comuna: resultado.comuna }))
        setMensaje('')
    }

    function cambiarDireccion(alternativa) {
        if (alternativa === usarOtraDireccion) return
        setUsarOtraDireccion(alternativa)
        let direccionSeleccionada = { ...direccionGuardada, referencia: '' }
        if (alternativa) direccionSeleccionada = direccionAlternativa
        setDatos(actual => ({ ...actual, ...direccionSeleccionada }))
        setErrores({})
        setMensaje('')
    }

    function cambiarAceptacion(valor) {
        setAceptado(valor)
        setErrores(actual => ({ ...actual, aceptado: validarCheckout(datos, valor).aceptado }))
        setMensaje('')
    }

    async function confirmar(evento) {
        evento.preventDefault()
        if (procesando.current) return
        if (carrito.length === 0) {
            setMensaje('Agrega un producto antes de continuar.')
            return
        }
        const resultado = validarCheckout(datos, aceptado)
        setErrores(resultado)
        if (Object.values(resultado).some(Boolean)) {
            setMensaje('Revisa los campos marcados antes de continuar.')
            return
        }
        if (!metodosPago.some(metodo => metodo.nombre === datos.medioPago)) {
            setMensaje('Selecciona un medio de pago disponible.')
            return
        }
        // Impide que datos alterados cambie la cantidad o el importe del pedido
        if (carrito.some(item => !Number.isSafeInteger(item.cantidad) || item.cantidad < 1 ||
            !Number.isFinite(item.precioUnitarioVenta) || item.precioUnitarioVenta < 0)) {
            setMensaje('Revisa las cantidades y los precios de tu carrito.')
            return
        }
        if (!Number.isFinite(subtotal) || subtotal < 0 || !Number.isFinite(total) || total < 0) {
            setMensaje('No es posible confirmar importes inválidos.')
            return
        }
        for (const item of carrito) {
            const disponible = productos.find(producto => producto && producto.id === item.id)
            if (disponible && item.precioUnitarioVenta !== obtenerPrecioVenta(disponible)) {
                setMensaje('Cambió el precio de un producto. Revisa tu carrito antes de continuar.')
                return
            }
            if (!disponible || disponible.stock < item.cantidad) {
                setMensaje('Cambió el inventario. Revisa las cantidades de tu carrito.')
                return
            }
        }
        const datosPedido = {
            rut: normalizarRut(usuarioActual.rut),
            usuarioId: usuarioActual.id,
            cliente: datos.nombre.trim(),
            correo: usuarioActual.correo,
            telefono: datos.telefono,
            direccion: datos.direccion.trim(),
            region: datos.region,
            comuna: datos.comuna,
            referencia: datos.referencia.trim(),
            productos: carrito.map(item => ({
                id: item.id,
                nombre: item.nombre,
                codigo: item.codigo,
                cantidad: item.cantidad,
                precio: item.precioUnitarioVenta
            })),
            subtotal,
            descuento,
            costoDespacho: despacho,
            total,
            medioPago: datos.medioPago
        }

        if (descuento > 0) {
            datosPedido.cupon = cuponAplicado
        }
        procesando.current = true
        let pedido
        try {
            pedido = await confirmarPedido(datosPedido)
        } catch (error) {
            pedido = null
        }
        if (!pedido) {
            procesando.current = false
            navigate('/pago-fallido', { replace: true, state: { motivo: 'No fue posible registrar el pedido. Revisa el inventario e inténtalo nuevamente.' } })
            return
        }
        procesando.current = false
        await vaciarCarrito()
        navigate(`/pedido-confirmado/${pedido.numero}`, { replace: true })
    }

    return (
        <CheckoutContenido
            datos={datos}
            direccionGuardada={direccionGuardada}
            usarOtraDireccion={usarOtraDireccion}
            cambiarDireccion={cambiarDireccion}
            comunas={comunas}
            regionesVolcan={regionesVolcan}
            confirmar={confirmar}
            cambiarCampo={cambiarCampo}
            aceptado={aceptado}
            setAceptado={cambiarAceptacion}
            errores={errores}
            carrito={carrito}
            subtotal={subtotal}
            descuento={descuento}
            despacho={despacho}
            total={total}
            mensaje={mensaje}
        />
    )
}
export default CheckoutContainer
