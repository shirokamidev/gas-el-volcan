import CampoAdmin from '../molecules/CampoAdmin'
import CampoImagenAdmin from '../molecules/CampoImagenAdmin'
import EditorTextoBlog from '../molecules/EditorTextoBlog'
import { Plus, Minus, ArrowUp, ArrowDown } from 'lucide-react'

// Formulario de publicaciones con bloques ordenados.
function AdminBlogsContenido({ blogs, categorias, datos, cambiar, editar, guardar, eliminar, nuevo, cambiarBloque, agregarBloque, quitarBloque, moverBloque, error, mensaje, ocupado, cargandoImagen, alCargarImagen }) {
    const opciones = [{ valor: '', etiqueta: 'Selecciona una categoría' }, ...categorias.map(categoria => ({ valor: categoria.idCategoriaBlog, etiqueta: categoria.nombreCategoria }))]
    return <>
        <div className="admin-tarjeta mb-4 p-3">
            <h2 className="h5">Publicaciones registradas</h2>
            <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Título</th><th>Categoría</th><th>Acciones</th></tr></thead><tbody>
                {blogs.map(blog => <tr key={blog.id}><td>{blog.titulo}</td><td>{blog.nombreCategoria}</td><td><div className="d-flex flex-wrap gap-2"><button className="btn btn-outline-primary" type="button" disabled={ocupado} onClick={() => editar(blog)}>Editar</button><button className="btn btn-outline-danger" type="button" disabled={ocupado} onClick={() => eliminar(blog.id)}>Eliminar</button></div></td></tr>)}
            </tbody></table></div>
            <button type="button" className="boton boton-naranja" disabled={ocupado} onClick={nuevo}>NUEVO BLOG</button>
        </div>
        <form className="admin-tarjeta admin-formulario" onSubmit={guardar} noValidate>
            <div className="admin-formulario-grilla">
                <CampoAdmin etiqueta="Título" nombre="titulo" valor={datos.titulo} cambiar={cambiar} />
                <CampoAdmin etiqueta="Categoría" nombre="idCategoriaBlog" valor={datos.idCategoriaBlog} cambiar={cambiar} opciones={opciones} />
                <CampoAdmin etiqueta="Fecha de publicación" nombre="fechaPublicacion" valor={datos.fechaPublicacion} cambiar={cambiar} tipo="date" />
                <CampoImagenAdmin imagen={datos.imagen} cambiar={valor => cambiar('imagen', valor)} alCargar={alCargarImagen} />
            </div>
            <div className="admin-campo mb-3"><label htmlFor="blog-resumen">Resumen</label><textarea id="blog-resumen" value={datos.resumen} maxLength={1000} onChange={evento => cambiar('resumen', evento.target.value)} /></div>
            <h2 className="h5">Contenido del blog</h2>
            <p className="small text-muted">Agrega párrafos, subtítulos o listas y selecciona el texto para darle formato.</p>
            {datos.bloques.map((bloque, indice) => <div className="admin-campo editor-blog-bloque" key={indice}>
                <div className="editor-blog-cabecera">
                    <CampoAdmin etiqueta={`Bloque ${indice + 1}`} nombre="tipo" valor={bloque.tipo} cambiar={(campo, valor) => cambiarBloque(indice, campo, valor)} opciones={[{ valor: 'p', etiqueta: 'Párrafo' }, { valor: 'h2', etiqueta: 'Subtítulo' }, { valor: 'lista', etiqueta: 'Lista' }]} />
                    <div className="editor-blog-orden">
                        <button type="button" className="editor-blog-boton" title="Subir bloque" aria-label={`Subir bloque ${indice + 1}`} disabled={indice === 0} onClick={() => moverBloque(indice, -1)}><ArrowUp size={18} aria-hidden="true" /></button>
                        <button type="button" className="editor-blog-boton" title="Bajar bloque" aria-label={`Bajar bloque ${indice + 1}`} disabled={indice === datos.bloques.length - 1} onClick={() => moverBloque(indice, 1)}><ArrowDown size={18} aria-hidden="true" /></button>
                    </div>
                </div>
                {bloque.tipo !== 'lista' && <EditorTextoBlog etiqueta={`Texto del bloque ${indice + 1}`} texto={bloque.textoEditor} cambiar={valor => cambiarBloque(indice, 'textoEditor', valor)} />}
                {bloque.tipo === 'lista' && <div>
                    {bloque.textoEditor.split('\n').map((elemento, posicion) => <div key={posicion} className="mb-3">
                        <span className="small">Elemento {posicion + 1}</span>
                        <EditorTextoBlog etiqueta={`Elemento ${posicion + 1} del bloque ${indice + 1}`} texto={elemento} cambiar={valor => {
                            const elementos = bloque.textoEditor.split('\n')
                            elementos[posicion] = valor
                            cambiarBloque(indice, 'textoEditor', elementos.join('\n'))
                        }} />
                        <button type="button" className="btn btn-sm btn-outline-danger" disabled={bloque.textoEditor.split('\n').length === 1} onClick={() => {
                            const elementos = bloque.textoEditor.split('\n').filter((texto, numero) => numero !== posicion)
                            cambiarBloque(indice, 'textoEditor', elementos.join('\n'))
                        }}><Minus size={16} aria-hidden="true" /> Quitar elemento</button>
                    </div>)}
                    <button type="button" className="btn btn-sm btn-outline-primary" disabled={bloque.textoEditor.split('\n').length >= 50} onClick={() => cambiarBloque(indice, 'textoEditor', bloque.textoEditor + '\n')}><Plus size={16} aria-hidden="true" /> Agregar elemento</button>
                </div>}
                <div className="editor-blog-acciones">
                    <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => agregarBloque(indice)}><Plus size={16} aria-hidden="true" /><span>Agregar bloque</span></button>
                    <button type="button" className="btn btn-sm btn-outline-danger" disabled={datos.bloques.length === 1} onClick={() => quitarBloque(indice)}><Minus size={16} aria-hidden="true" /><span>Quitar bloque</span></button>
                </div>
            </div>)}
            {!datos.bloques.length && <button type="button" className="btn btn-outline-primary" onClick={() => agregarBloque(-1)}><Plus size={16} aria-hidden="true" /> Agregar bloque</button>}
            {error && <p className="admin-error mt-3" role="alert">{error}</p>}
            {mensaje && <p className="alert alert-success mt-3" role="status">{mensaje}</p>}
            <div className="admin-pie-formulario"><button type="submit" className="boton boton-naranja" disabled={ocupado || cargandoImagen}>GUARDAR BLOG</button><button type="button" className="boton boton-borde-oscuro" onClick={nuevo} disabled={ocupado}>CANCELAR</button></div>
        </form>
    </>
}

export default AdminBlogsContenido
