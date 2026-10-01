import { Pencil, Plus } from 'lucide-react'
import IconoBasurero from '../atoms/IconoBasurero'
import LayoutAdmin from '../templates/LayoutAdmin'

// Presenta categorías y formulario sin administrar su persistencia
function AdminCategoriasContenido({ categorias, productos, nombre, editarId,
    errorNombre, errorGeneral, mensaje, cambiarNombre, comenzarEdicion,
    cancelarEdicion, guardar, eliminar }) {
    let descripcionError = undefined
    if (errorNombre) {
        descripcionError = 'error-nombre-categoria'
    }

    return (
        <LayoutAdmin titulo="Categorías" descripcion="Organiza las categorías del catálogo de Gas El Volcán.">
            <div className="admin-paneles admin-categorias-layout">
                <section className="admin-tarjeta">
                    <h2>Categorías registradas</h2>
                    <div className="admin-tabla-desplazable">
                        <table className="admin-tabla">
                            <thead>
                                <tr>
                                    <th>Categoría</th>
                                    <th>Productos</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categorias.map(item => (
                                    <tr key={item.id}>
                                        <td><strong>{item.label}</strong></td>
                                        <td>{productos.filter(producto => producto.categoria === item.valor).length}</td>
                                        <td>
                                            <div className="admin-acciones">
                                                <button type="button" onClick={() => comenzarEdicion(item)} aria-label={`Editar ${item.label}`}>
                                                    <Pencil size={18} />
                                                </button>
                                                <button type="button" onClick={() => eliminar(item)} aria-label={`Eliminar ${item.label}`}>
                                                    <IconoBasurero size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
                <section className="admin-tarjeta">
                    <h2>{editarId !== null && 'Editar categoría'}{editarId === null && 'Nueva categoría'}</h2>
                    <form onSubmit={guardar} noValidate className="admin-formulario">
                        <div className="admin-campo">
                            <label htmlFor="nombre-categoria">Nombre de la categoría *</label>
                            <input
                                id="nombre-categoria"
                                value={nombre}
                                onChange={evento => cambiarNombre(evento.target.value)}
                                maxLength={70}
                                aria-invalid={Boolean(errorNombre)}
                                aria-describedby={descripcionError}
                            />
                            {errorNombre && (
                                <small id="error-nombre-categoria" className="admin-error-campo" role="alert">
                                    {errorNombre}
                                </small>
                            )}
                        </div>
                        {errorGeneral && (
                            <p className="admin-error" role="alert">{errorGeneral}</p>
                        )}
                        <div className="admin-pie-formulario">
                            <button type="submit" className="boton boton-naranja">
                                <Plus size={17} aria-hidden="true" /> GUARDAR
                            </button>
                            {editarId !== null && (
                                <button type="button" className="boton boton-borde-oscuro" onClick={cancelarEdicion}>
                                    CANCELAR
                                </button>
                            )}
                        </div>
                    </form>
                    {mensaje && (
                        <p className="admin-mensaje-categoria" role="status">{mensaje}</p>
                    )}
                </section>
            </div>
        </LayoutAdmin>
    )
}

export default AdminCategoriasContenido
