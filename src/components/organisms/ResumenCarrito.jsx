import { Link } from 'react-router-dom'
import { formatearPrecio } from '../../utils/formatearPrecio'
import FormularioCupon from '../molecules/FormularioCupon'

// Agrupa los importes y el paso de compra sin calcular descuentos
function ResumenCarrito({ subtotal, total, descuento, cupon, setCupon,
    mensajeCupon, formularioCupon, aplicarCupon, continuar, compraValida = true }) {
    return (
        <aside className="resumen-carrito">
            <h2>Resumen de compra</h2>
            <div className="resumen-fila">
                <span>Subtotal</span>
                <strong>${formatearPrecio(subtotal)}</strong>
            </div>
            <FormularioCupon
                cupon={cupon}
                setCupon={setCupon}
                mensajeCupon={mensajeCupon}
                formularioCupon={formularioCupon}
                descuento={descuento}
                aplicarCupon={aplicarCupon}
            />
            {descuento > 0 && (
                <div className="resumen-fila">
                    <span>Descuento aplicado</span>
                    <strong>{descuento}%</strong>
                </div>
            )}
            <div className="resumen-fila resumen-total">
                <strong>TOTAL</strong>
                <strong>${formatearPrecio(total)}</strong>
            </div>
            <button type="button" className="boton boton-naranja boton-bloque" onClick={continuar} disabled={!compraValida}>
                CONTINUAR
            </button>
            <Link className="carrito-seguir-comprando" to="/productos">Seguir comprando</Link>
        </aside>
    )
}

export default ResumenCarrito
