import '../../assets/css/pages/admin-reportes.css'
import { Fragment } from 'react'
import { ClipboardList, Search, Receipt, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { etapasDespacho } from '../../services/recorridosApi'
import EtiquetaEstado from '../atoms/EtiquetaEstado'
import DetalleOrden from './DetalleOrden'
import LayoutAdmin from '../templates/LayoutAdmin'
import { formatearPrecio } from '../../utils/formatearPrecio'

// El detalle de un pedido queda justo debajo de su fila.
function AdminOrdenesContenido({
    ordenes, busqueda, setBusqueda, filtradas, seleccion,
    mensaje, alternarSeleccion, textoDetalle, actualizar, soloLectura = false
}) {
    return (
        <LayoutAdmin
            titulo="Pedidos de clientes"
            descripcion="Consulta los pedidos y actualiza sus estados de despacho."
        >
            <div className="panel-nuevo admin-ordenes-contenido">
                <div className="admin-ordenes-superior">
                    <span className="etiqueta-capsula">
                        <ClipboardList size={16} /> {ordenes.length} PEDIDOS REGISTRADOS
                    </span>
                    <label className="admin-busqueda">
                        <Search size={17} />
                        <input
                            value={busqueda}
                            onChange={evento => setBusqueda(evento.target.value)}
                            placeholder="Buscar por cliente, RUT o número"
                        />
                    </label>
                </div>

                <div className="tabla-ordenes-scroll">
                    <table className="tabla-ordenes">
                        <thead>
                            <tr>
                                <th>Orden</th>
                                <th>Cliente</th>
                                <th>Fecha</th>
                                <th>Total</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtradas.map(orden => (
                                <Fragment key={orden.numero}>
                                    <tr className="admin-orden-fila">
                                        <td className="admin-orden-numero"><strong>{orden.numero}</strong></td>
                                        <td className="admin-orden-cliente">{orden.cliente}</td>
                                        <td className="admin-orden-fecha">{new Date(orden.fecha).toLocaleDateString('es-CL')}</td>
                                        <td className="admin-orden-total">${formatearPrecio(orden.total)}</td>
                                        <td className="admin-orden-estado"><EtiquetaEstado estado={orden.estado} /></td>
                                        <td className="admin-orden-celda-acciones">
                                            <div className="admin-ordenes-acciones">
                                                <button
                                                    type="button"
                                                    aria-expanded={seleccion === orden.numero}
                                                    onClick={() => alternarSeleccion(orden.numero)}
                                                >
                                                    <Eye size={17} aria-hidden="true" />
                                                    <span className="admin-orden-texto-escritorio">{textoDetalle(orden.numero)}</span>
                                                    <span className="admin-orden-texto-movil" aria-hidden="true">Detalle</span>
                                                </button>
                                                {!soloLectura && <Link
                                                    to={`/admin/pedidos/${encodeURIComponent(orden.numero)}/boleta`}
                                                    title="Ver boleta del pedido"
                                                >
                                                    <Receipt size={17} aria-hidden="true" />
                                                    <span className="admin-orden-texto-escritorio">Ver boleta</span>
                                                    <span className="admin-orden-texto-movil" aria-hidden="true">Boleta</span>
                                                </Link>}
                                            </div>
                                        </td>
                                    </tr>
                                    {seleccion === orden.numero && (
                                        <tr className="admin-orden-detalle-fila">
                                            <td colSpan={6}>
                                                <section className="admin-detalle-orden pagina-rastreo">
                                                    {!soloLectura && <div className="admin-estado-editar">
                                                        <label htmlFor={`admin-estado-${orden.numero}`}>
                                                            Actualizar estado del pedido
                                                        </label>
                                                        <select
                                                            id={`admin-estado-${orden.numero}`}
                                                            value={orden.etapa}
                                                            onChange={evento => actualizar(orden, evento.target.value)}
                                                        >
                                                            {etapasDespacho.map((etapa, indice) => (
                                                                <option key={etapa} value={indice}>{etapa}</option>
                                                            ))}
                                                        </select>
                                                    </div>}
                                                    <DetalleOrden orden={orden} mostrarEnlace={false} />
                                                </section>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                    {filtradas.length === 0 && <p>No hay pedidos que coincidan con la búsqueda.</p>}
                </div>
                {mensaje && <p className="mensaje-formulario-nuevo" role="status">{mensaje}</p>}
            </div>
        </LayoutAdmin>
    )
}

export default AdminOrdenesContenido
