import '../assets/css/pages/admin-reportes.css'
import { Link } from 'react-router-dom'
import { Pencil } from 'lucide-react'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { useProductos } from '../context/ProductosContext'
import { obtenerLimiteCritico } from '../services/almacenamientoDatos'

// Listado de productos con stock crítico
function AdminCriticosContainer() {
    const { productos } = useProductos()
    const criticos = productos.filter(item => item && Number.isFinite(Number(item.stock)) && Number(item.stock) <= obtenerLimiteCritico(item))
    return (
        <LayoutAdmin
            titulo="Productos críticos"
            descripcion="Productos sin existencias o que alcanzaron su límite de stock."
        >
            <section className="admin-tarjeta">
                <div className="admin-encabezado-tarjeta">
                    <h2>{criticos.length} productos requieren atención</h2>
                    <Link to="/admin/productos">Ver inventario completo</Link>
                </div>
                <div className="admin-tabla-desplazable">
                    <table className="admin-tabla">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Producto</th>
                                <th>Stock actual</th>
                                <th>Límite crítico</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {criticos.map(item => (
                                <tr key={item.id}>
                                    <td>{item.codigo}</td>
                                    <td><strong>{item.nombre}</strong></td>
                                    <td className="texto-peligro"><strong>{item.stock}</strong></td>
                                    <td>{obtenerLimiteCritico(item)}</td>
                                    <td>
                                        <Link
                                            className="admin-icono-enlace"
                                            to={`/admin/productos/editar/${item.id}`}
                                            aria-label={`Editar ${item.nombre}`}
                                        >
                                            <Pencil size={18} />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {criticos.length === 0 && (
                    <p>Todos los productos se encuentran sobre su límite crítico.</p>
                )}
            </section>
        </LayoutAdmin>
    )
}

export default AdminCriticosContainer
