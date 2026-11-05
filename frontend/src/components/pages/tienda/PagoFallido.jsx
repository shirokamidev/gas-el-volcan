import { AlertCircle, ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import '../../../assets/css/pages/checkout.css'
import { cargarCarrito } from '../../../services/almacenamientoCarrito'

// Explica el fallo de registro sin afirmar que se efectuó un cobro
function PagoFallido() {
    const ubicacion = useLocation()
    const hayCarrito = cargarCarrito().length > 0
    let motivo = ''

    // Solo se presentan mensajes públicos aprobados, nunca excepciones internas
    const mensajesPermitidos = [
        'No fue posible guardar el inventario.',
        'No fue posible registrar el pedido en este navegador.'
    ]
    if (ubicacion.state && mensajesPermitidos.includes(ubicacion.state.motivo)) {
        motivo = ubicacion.state.motivo
    }

    let mensajeCarrito = 'Puedes regresar a la tienda para elegir tus productos.'
    if (hayCarrito) mensajeCarrito = 'Los artículos permanecen en tu carrito.'
    return (
        <main className="pagina-nueva pagina-pago-fallido">
            <div className="contenedor">
                <section className="pago-fallido-contenido" role="alert">
                    <AlertCircle className="pago-fallido-icono" size={46} aria-hidden="true" />
                    <h1>Pago no realizado</h1>
                    <p className="pago-fallido-subtitulo">No se pudo completar el pedido.</p>
                    {motivo && <p className="pago-fallido-motivo">{motivo}</p>}
                    <p className="pago-fallido-informacion">No se efectuó ningún cobro. {mensajeCarrito}</p>
                    <Link className="boton boton-naranja pago-fallido-volver" to="/checkout">
                        <ArrowLeft size={17} aria-hidden="true" /> VOLVER AL CHECKOUT
                    </Link>
                </section>
            </div>
        </main>
    )
}

export default PagoFallido
