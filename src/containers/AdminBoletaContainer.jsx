import '../assets/css/pages/admin-boleta.css'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Printer, ArrowLeft } from 'lucide-react'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { useOrdenes } from '../context/OrdenesContext'
import { formatearPrecio } from '../utils/formatearPrecio'
import { mostrarComuna } from '../utils/formatearUbicacion'

// El comprobante mantiene el regreso al historial desde el que se abrió.
function AdminBoletaContainer() {
    const { numero } = useParams()
    const [parametros] = useSearchParams()
    const { ordenes } = useOrdenes()
    const orden = ordenes.find(item => item && item.numero === numero)
    let regreso = '/admin/pedidos'
    let textoRegreso = 'Volver a pedidos'
    const usuario = parametros.get('usuario')
    if (parametros.get('desde') === 'historial' && usuario && /^\d+$/.test(usuario)) {
        regreso = `/admin/usuarios/historial/${usuario}`
        textoRegreso = 'Volver al historial'
    }
    let comprobanteValido = false
    if (orden && Array.isArray(orden.productos) && orden.productos.length > 0) {
        comprobanteValido = orden.productos.every(item => item && Number.isSafeInteger(item.cantidad) && item.cantidad > 0 && Number.isFinite(item.precio) && item.precio >= 0)
    }

    if (!orden) {
        return (
            <LayoutAdmin titulo="Pedido no encontrado" descripcion="No hay datos para el comprobante solicitado.">
                <Link to={regreso}>{textoRegreso}</Link>
            </LayoutAdmin>
        )
    }

    let productos = []
    if (Array.isArray(orden.productos)) productos = orden.productos.filter(Boolean)
    return (
        <LayoutAdmin titulo="Comprobante de compra" descripcion={`Pedido ${orden.numero}`}>
            <section className="admin-tarjeta admin-boleta">
                <div className="admin-boleta-acciones">
                    <Link to={regreso} className="boton boton-borde-oscuro">
                        <ArrowLeft size={17} /> VOLVER
                    </Link>
                    <button type="button" className="boton boton-azul" disabled={!comprobanteValido} onClick={() => window.print()}>
                        <Printer size={17} /> IMPRIMIR
                    </button>
                </div>

                <div className="admin-boleta-impresion">
                    <header className="admin-boleta-encabezado">
                        <h2>Comprobante de compra</h2>
                        <strong>{orden.numero}</strong>
                        <p>{new Date(orden.fecha).toLocaleDateString('es-CL')}</p>
                    </header>

                    <div className="admin-boleta-detalles">
                        <p><strong>Destinatario:</strong> {orden.cliente}</p>
                        <p><strong>RUT:</strong> {orden.rut}</p>
                        <p><strong>Dirección:</strong> {orden.direccion}, {mostrarComuna(orden.region, orden.comuna)}</p>
                        <p><strong>Medio de pago:</strong> {orden.medioPago}</p>
                    </div>
                    <div className="admin-boleta-productos">
                        {productos.map((item, indice) => (
                            <div key={`${item.id}-${indice}`} className="admin-boleta-producto">
                                <span>{item.cantidad} × <span>{item.nombre}</span></span>
                                <strong>${formatearPrecio(item.precio * item.cantidad)}</strong>
                            </div>
                        ))}
                    </div>
                    <div className="admin-boleta-totales">
                        <p>Subtotal <strong>${formatearPrecio(orden.subtotal)}</strong></p>
                        <p>Despacho <strong>${formatearPrecio(orden.costoDespacho)}</strong></p>
                        <p>Total <strong>${formatearPrecio(orden.total)}</strong></p>
                    </div>
                </div>
            </section>
        </LayoutAdmin>
    )
}

export default AdminBoletaContainer
