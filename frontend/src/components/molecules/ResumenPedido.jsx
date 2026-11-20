import { formatearPrecio } from '../../utils/formatearPrecio'

// Desglose de importes compartido entre compra e historial
function ResumenPedido({ subtotal, descuento, costoDespacho, total }) {
    return <div className="pedido-totales">
        <div><span>Subtotal</span><strong>${formatearPrecio(subtotal)}</strong></div>
        {descuento > 0 && <div><span>Descuento de cupón</span><strong>-{descuento}%</strong></div>}
        <div><span>Despacho</span><strong>${formatearPrecio(costoDespacho)}</strong></div>
        <div className="pedido-totales-final"><span>Total</span><strong>${formatearPrecio(total)}</strong></div>
    </div>
}
export default ResumenPedido
