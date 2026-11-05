import ConfirmacionContenido from '../components/organisms/ConfirmacionContenido'
import { Link, useParams } from 'react-router-dom'
import { useOrdenes } from '../context/OrdenesContext'
import { useAuth } from '../hooks/useAuth'
import '../assets/css/pages/checkout.css'

// Consulta del pedido confirmado
function PedidoConfirmadoContainer() {
    const { numero } = useParams()
    const { ordenes } = useOrdenes()
    const { usuarioActual } = useAuth()
    const orden = ordenes.find(item => item && usuarioActual && item.numero === numero && String(item.usuarioId) === String(usuarioActual.id))
    if (!orden) {
        return (
            <main className="pagina-nueva pagina-pedido-no-encontrado">
                <div className="contenedor">
                    <section className="panel-nuevo pedido-no-encontrado-contenido">
                        <h1>Pedido no encontrado</h1>
                        <Link to="/mi-cuenta/pedidos">Ver mis pedidos</Link>
                    </section>
                </div>
            </main>
        )
    }
    return <ConfirmacionContenido numero={numero} orden={orden} />
}
export default PedidoConfirmadoContainer
