import IconoBasurero from '../atoms/IconoBasurero'
import { Pencil, History } from 'lucide-react'
import { Link } from 'react-router-dom'

// El nombre del rol se presenta con mayúscula inicial, sin alterar su valor guardado
function mostrarRol(rol) {
    if (!rol) return ''
    const nombre = String(rol).trim().toLowerCase()
    return nombre.charAt(0).toUpperCase() + nombre.slice(1)
}

// Listado de usuarios con acciones de edición y eliminación diferenciadas
function AdminTablaUsuarios({ usuarios, buscar, setBuscar, eliminar }) {
    function nombreAccion(item) {
        const repetido = usuarios.filter(usuario => usuario && usuario.nombre === item.nombre).length > 1
        if (repetido) return `${item.nombre} ${item.apellidoPaterno}`
        return item.nombre
    }
    return (
        <section className="admin-tarjeta">
            <div className="admin-herramientas">
                <label htmlFor="admin-buscar-usuario">Buscar usuario</label>
                <input
                    id="admin-buscar-usuario"
                    type="search"
                    placeholder="Nombre, correo o RUT"
                    value={buscar}
                    onChange={evento => setBuscar(evento.target.value)}
                />
                <Link className="boton boton-naranja" to="/admin/usuarios/nuevo">
                    NUEVO USUARIO
                </Link>
            </div>
            <div className="admin-tabla-desplazable">
                <table className="admin-tabla">
                    <thead>
                        <tr>
                            <th>RUT</th>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.filter(Boolean).map(item => (
                            <tr key={item.id}>
                                <td>{item.rut}</td>
                                <td>
                                    <strong>{item.nombre} {item.apellidoPaterno}</strong>
                                </td>
                                <td>{item.correo}</td>
                                <td>{item.telefono}</td>
                                <td className="admin-rol">{mostrarRol(item.rol)}</td>
                                <td>
                                    <div className="admin-acciones">
                                        <Link
                                            className="admin-icono-enlace"
                                            to={`/admin/usuarios/historial/${item.id}`}
                                            aria-label={`Historial de compras de ${nombreAccion(item)}`}
                                            title="Historial de compras"
                                        >
                                            <History size={18} aria-hidden="true" />
                                        </Link>
                                        <Link
                                            className="admin-icono-enlace"
                                            to={`/admin/usuarios/editar/${item.id}`}
                                            aria-label={`Editar ${nombreAccion(item)}`}
                                            title="Editar usuario"
                                        >
                                            <Pencil size={18} aria-hidden="true" />
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => eliminar(item.id, item.nombre)}
                                            aria-label={`Eliminar ${nombreAccion(item)}`}
                                            title="Eliminar usuario"
                                        >
                                            <IconoBasurero size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {usuarios.length === 0 && (
                <p className="aviso-vacio">No se encontraron usuarios.</p>
            )}
        </section>
    )
}

export default AdminTablaUsuarios
