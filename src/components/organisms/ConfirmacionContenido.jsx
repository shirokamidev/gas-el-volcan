import { CheckCircle2, House, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import DetalleOrden from './DetalleOrden'

// Confirmación con la misma ficha de seguimiento que utiliza Rastreo
function ConfirmacionContenido({ orden }) {
    if (orden && Array.isArray(orden.productos) && orden.productos.length === 0) {
        return null
    }
    return (
        <main className="pagina-nueva pagina-rastreo pagina-confirmacion">
            <div className="contenedor">
                <header className="confirmacion-encabezado">
                    <CheckCircle2 size={28} aria-hidden="true" />
                    <div>
                        <h1>¡Tu pedido fue registrado!</h1>
                        <p>Guarda el número de pedido para consultar su estado cuando lo necesites.</p>
                    </div>
                </header>
                <section className="panel-nuevo rastreo-resultado" aria-label="Detalle de tu compra">
                    <DetalleOrden orden={orden} mostrarMapa={false} mostrarEnlace={false} />
                    <aside className="confirmacion-aviso-comprobante" aria-label="Comprobante de compra">
                        <ReceiptText size={22} aria-hidden="true" />
                        <div>
                            <strong>Consulta tu comprobante</strong>
                            <p>Revisa el detalle de tu compra en <Link to="/mi-cuenta/pedidos">Mis compras</Link>. Si recibiste una copia por correo electrónico, también puedes consultarla allí.</p>
                        </div>
                    </aside>
                    <nav className="confirmacion-acciones" aria-label="Opciones después de comprar">
                        <Link className="boton boton-naranja" to="/">
                            <House size={17} aria-hidden="true" /> VOLVER A INICIO
                        </Link>
                    </nav>
                </section>
            </div>
        </main>
    )
}

export default ConfirmacionContenido
