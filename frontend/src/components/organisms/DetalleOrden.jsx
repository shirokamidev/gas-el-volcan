import { Link } from 'react-router-dom'
import { mostrarComuna } from '../../utils/formatearUbicacion'
import { PackageCheck, Package, Boxes, ReceiptText } from 'lucide-react'
import EtiquetaEstado from '../atoms/EtiquetaEstado'
import ResumenPedido from '../molecules/ResumenPedido'
import MapaPedido from './MapaPedido'
import { formatearPrecio } from '../../utils/formatearPrecio'
import { etapasDespacho } from '../../services/recorridosApi'

// Presenta la información del pedido sin modificar su estado desde la vista pública
function DetalleOrden({ orden, mostrarMapa = true, mostrarEnlace = true, onConsultarOtro, mostrarAvisoComprobante = false }) {
    let productosVisibles = []
    if (Array.isArray(orden.productos)) productosVisibles = orden.productos.filter(Boolean)

    return <div className="detalle-orden">
        <div className="detalle-orden-encabezado">
            <div><small>NÚMERO DE PEDIDO</small><h2>{orden.numero}</h2>
                <span>{new Date(orden.fecha).toLocaleDateString('es-CL')}</span></div>
            <EtiquetaEstado estado={orden.estado} />
        </div>
        <div className="detalle-orden-grid">
            <div><strong>Destinatario</strong><p>{orden.cliente}</p></div>
            <div><strong>Dirección de entrega</strong><p>{orden.direccion}, {mostrarComuna(orden.region, orden.comuna)}</p></div>
            <div><strong>Medio de pago</strong><p>{orden.medioPago}</p></div>
        </div>
        <h3>Productos del pedido</h3>
        <div className="detalle-orden-items">
            {productosVisibles.map(item => <div key={item.id}>
                <span>{item.cantidad} × {item.nombre}</span>
                <strong>${formatearPrecio(item.precio * item.cantidad)}</strong>
            </div>)}
        </div>
        <ResumenPedido subtotal={orden.subtotal} descuento={orden.descuento}
            costoDespacho={orden.costoDespacho} total={orden.total} />
        <section className="seguimiento-estado-general">
            <h3>Estado del despacho</h3>
            <ol className="seguimiento-etapas" aria-label="Estado de tu pedido">
                {etapasDespacho.map((etapa, indice) => {
                    let clase = 'seguimiento-etapa'
                    if (indice === orden.etapa) clase += ' activo'
                    if (indice < orden.etapa) clase += ' completado'
                    return <li className={clase} key={etapa}>
                        <span className="seguimiento-etapa-punto">{indice + 1}</span>
                        <span>{etapa}</span>
                    </li>
                })}
            </ol>
        </section>
        {orden.etapa === 0 && <div className="seguimiento-aviso-estado">
            <Package size={24} aria-hidden="true" />
            <div><strong>¡Pedido recibido!</strong><p>Ya tenemos tu solicitud. Te avisaremos cuando comience la preparación.</p></div>
        </div>}
        {orden.etapa === 1 && <div className="seguimiento-aviso-estado">
            <Boxes size={24} aria-hidden="true" />
            <div><strong>Estamos preparando tu pedido</strong><p>Revisamos los productos antes de iniciar el despacho.</p></div>
        </div>}
        {mostrarMapa && orden.etapa === 2 && <MapaPedido orden={orden} />}
        {orden.etapa === 3 && <div className="seguimiento-aviso-estado seguimiento-aviso-estado--entregado">
            <PackageCheck size={24} aria-hidden="true" />
            <div><strong>¡Tu pedido fue entregado!</strong><p>El despacho finalizó. Gracias por comprar en Gas El Volcán.</p></div>
        </div>}
        {mostrarEnlace && <p className="detalle-orden-enlace">
            {onConsultarOtro && <button type="button" onClick={onConsultarOtro}>Consultar otro pedido</button>}
            {!onConsultarOtro && <Link to="/rastreo">Consultar otro pedido</Link>}
        </p>}
        {mostrarAvisoComprobante && orden.etapa === 3 && <aside className="seguimiento-aviso-comprobante" aria-label="Consulta tu boleta">
            <ReceiptText size={22} aria-hidden="true" />
            <div>
                <strong>¿Quieres revisar tu boleta?</strong>
                <p>Tu pedido ya fue entregado. Consulta el detalle de tu compra en <Link to="/mi-cuenta/pedidos">Mis compras</Link>. Si recibiste la boleta por correo electrónico, también puedes revisarla allí.</p>
            </div>
        </aside>}
    </div>
}
export default DetalleOrden
