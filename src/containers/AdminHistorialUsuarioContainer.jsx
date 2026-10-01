import '../assets/css/pages/admin-usuarios-historial.css'
import { Link, useParams } from 'react-router-dom'
import { Receipt, ArrowLeft } from 'lucide-react'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { cargarUsuarios } from '../services/almacenamientoDatos'
import { useOrdenes } from '../context/OrdenesContext'
import { formatearPrecio } from '../utils/formatearPrecio'

// El historial relaciona las compras con el usuario por ID, RUT o correo
function AdminHistorialUsuarioContainer() {
    const { id } = useParams()
    const usuario = cargarUsuarios().find(item => item && String(item.id) === String(id))
    const { ordenes } = useOrdenes()

    if (!usuario) {
        return (
            <LayoutAdmin
                titulo="Usuario no encontrado"
                descripcion="La cuenta solicitada no está disponible."
            >
                <Link to="/admin/usuarios">Volver a usuarios</Link>
            </LayoutAdmin>
        )
    }

    const compras = ordenes.filter(orden => {
        if (!orden) return false
        if (orden.usuarioId !== undefined && orden.usuarioId !== null) {
            return String(orden.usuarioId) === String(usuario.id)
        }
        return orden.rut === usuario.rut && orden.correo === usuario.correo
    })

    return (
        <LayoutAdmin
            titulo="Historial de compras"
            descripcion={`${usuario.nombre} ${usuario.apellidoPaterno} · ${usuario.correo}`}
        >
            <section className="admin-tarjeta">
                <div className="admin-encabezado-tarjeta">
                    <h2>{compras.length} pedidos registrados</h2>
                    <Link to="/admin/usuarios">
                        <ArrowLeft size={17} /> Volver a usuarios
                    </Link>
                </div>
                <div className="admin-tabla-desplazable">
                    <table className="admin-tabla">
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Fecha</th>
                                <th>Estado</th>
                                <th>Total</th>
                                <th>Comprobante</th>
                            </tr>
                        </thead>
                        <tbody>
                            {compras.map(orden => (
                                <tr key={orden.numero}>
                                    <td><strong>{orden.numero}</strong></td>
                                    <td>{new Date(orden.fecha).toLocaleDateString('es-CL')}</td>
                                    <td>{orden.estado}</td>
                                    <td>${formatearPrecio(orden.total)}</td>
                                    <td>
                                        <Link
                                            to={`/admin/pedidos/${encodeURIComponent(orden.numero)}/boleta?desde=historial&usuario=${encodeURIComponent(id)}`}
                                            aria-label={`Ver comprobante de ${orden.numero}`}
                                        >
                                            <Receipt size={19} /> Ver boleta
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {compras.length === 0 && (
                    <p>Este usuario todavía no tiene compras registradas.</p>
                )}
            </section>
        </LayoutAdmin>
    )
}

export default AdminHistorialUsuarioContainer
