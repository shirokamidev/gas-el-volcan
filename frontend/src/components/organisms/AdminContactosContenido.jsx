import { Fragment } from 'react'
import { Mail, Eye, Search } from 'lucide-react'
import LayoutAdmin from '../templates/LayoutAdmin'
import '../../assets/css/pages/admin-reportes.css'
import '../../assets/css/pages/admin-pedidos.css'
import '../../assets/css/pages/admin-contactos.css'

// Muestra las consultas y el formulario de respuesta administrativa.
function AdminContactosContenido({ contactos, filtrados, busqueda, setBusqueda, estado, setEstado,
    detalle, seleccionar, respuesta, setRespuesta, guardar, mensaje, error, cargando, guardando, cargar }) {
    return (
        <LayoutAdmin titulo="Mensajes de contacto" descripcion="Consulta y responde los mensajes enviados desde la tienda.">
            <div className="panel-nuevo admin-ordenes-contenido admin-contactos">
                <div className="admin-ordenes-superior">
                    <span className="etiqueta-capsula"><Mail size={16} /> {contactos.length} MENSAJES REGISTRADOS</span>
                    <label className="admin-busqueda">
                        <Search size={17} />
                        <input aria-label="Buscar mensajes" placeholder="Buscar nombre, correo o asunto" value={busqueda} onChange={evento => setBusqueda(evento.target.value)} />
                    </label>
                    <select className="form-select admin-contactos-filtro" aria-label="Filtrar estado" value={estado} onChange={evento => setEstado(evento.target.value)}>
                        <option value="">Todos los estados</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Respondido">Respondido</option>
                    </select>
                    <button type="button" className="boton boton-azul" disabled={cargando || guardando} onClick={cargar}>Actualizar</button>
                </div>
                {error && <p className="text-danger" role="alert">{error}</p>}
                {mensaje && <p className="text-success" role="status">{mensaje}</p>}
                {cargando && <p role="status">Cargando mensajes...</p>}
                {!cargando && filtrados.length === 0 && <p>No hay mensajes para mostrar.</p>}
                <div className="tabla-ordenes-scroll">
                    <table className="tabla-ordenes">
                        <thead><tr><th>Remitente</th><th>Asunto</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr></thead>
                        <tbody>
                            {filtrados.map(contacto => (
                                <Fragment key={contacto.id}>
                                    <tr className="admin-orden-fila">
                                        <td className="admin-contactos-nombre">{contacto.nombre}</td>
                                        <td className="admin-contactos-asunto">{contacto.asunto}</td>
                                        <td className="admin-contactos-fecha">{new Date(contacto.fecha).toLocaleDateString('es-CL')}</td>
                                        <td className="admin-contactos-estado">{contacto.estado}</td>
                                        <td className="admin-orden-celda-acciones">
                                            <div className="admin-ordenes-acciones">
                                            <button type="button" disabled={guardando} aria-expanded={Boolean(detalle && detalle.id === contacto.id)} onClick={() => seleccionar(contacto.id)}>
                                                <Eye size={17} /> Detalle
                                            </button>
                                        </div>
                                        </td>
                                    </tr>
                                    {detalle && detalle.id === contacto.id && (
                                        <tr className="admin-orden-detalle-fila">
                                            <td colSpan={5}>
                                                <section className="admin-contactos-detalle">
                                                    <h2>Detalle del mensaje</h2>
                                                    <p><strong>Correo:</strong> {detalle.correo}</p>
                                                    {detalle.telefono && <p><strong>Teléfono:</strong> {detalle.telefono}</p>}
                                                    <p className="admin-contactos-texto"><strong>Mensaje:</strong> {detalle.mensaje}</p>
                                                    {detalle.respuesta && (
                                                        <div><h3>Respuesta registrada</h3><p className="admin-contactos-texto">{detalle.respuesta}</p><p>{new Date(detalle.fechaRespuesta).toLocaleString('es-CL')}</p></div>
                                                    )}
                                                    {detalle.estado === 'Pendiente' && (
                                                        <form onSubmit={guardar}>
                                                            <label htmlFor="respuesta-contacto" className="form-label">Respuesta al remitente</label>
                                                            <textarea id="respuesta-contacto" className="form-control" rows={4} maxLength={2000} value={respuesta} onChange={evento => setRespuesta(evento.target.value)} required />
                                                            <button type="submit" disabled={guardando} className="boton boton-azul mt-3">Guardar respuesta</button>
                                                        </form>
                                                    )}
                                                </section>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default AdminContactosContenido
