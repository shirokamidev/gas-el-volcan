import { Printer } from 'lucide-react'
import { formatearPrecio } from '../../utils/formatearPrecio'
import { mostrarComuna } from '../../utils/formatearUbicacion'

// Comprobante de la compra seleccionada en el historial de la cuenta
function ComprobanteCuenta({ orden }) {
    let productos = []
    if (Array.isArray(orden.productos)) productos = orden.productos.filter(Boolean)
    return (
        <section className="cuenta-comprobante" aria-label={`Comprobante del pedido ${orden.numero}`}>
            <div className="cuenta-comprobante-cabecera">
                <div className="cuenta-comprobante-encabezado-fila">
                    <h3>Comprobante de compra</h3>
                    <button className="boton boton-azul cuenta-comprobante-imprimir" aria-label="Imprimir comprobante" type="button" onClick={() => window.print()}>
                        <Printer size={18} aria-hidden="true" /> IMPRIMIR COMPROBANTE
                    </button>
                </div>
                <strong>{orden.numero}</strong>
                <p>{new Date(orden.fecha).toLocaleDateString('es-CL')}</p>
            </div>
            <div className="cuenta-comprobante-datos">
                <p><strong>Destinatario:</strong> {orden.cliente}</p>
                <p><strong>Dirección:</strong> {orden.direccion}, {mostrarComuna(orden.region, orden.comuna)}</p>
                <p><strong>Medio de pago:</strong> {orden.medioPago}</p>
            </div>
            <div className="cuenta-comprobante-items">
                {productos.map((producto, indice) => (
                    <div key={`${producto.id}-${indice}`}>
                        <span>{producto.cantidad} × {producto.nombre}</span>
                        <strong>${formatearPrecio(producto.precio * producto.cantidad)}</strong>
                    </div>
                ))}
            </div>
            <div className="cuenta-comprobante-totales">
                <p>Subtotal <strong>${formatearPrecio(orden.subtotal)}</strong></p>
                <p>Despacho <strong>${formatearPrecio(orden.costoDespacho)}</strong></p>
                <p>Total <strong>${formatearPrecio(orden.total)}</strong></p>
            </div>
        </section>
    )
}

export default ComprobanteCuenta
