import { useEffect, useState } from 'react'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import AdminBlogsContenido from '../components/organisms/AdminBlogsContenido'
import { consultarBlogs, guardarBlog, eliminarBlog } from '../services/gestionBlogs'
import { limpiarTextoBlog } from '../utils/formatoBlog'

const datosIniciales = { titulo: '', resumen: '', idCategoriaBlog: '', fechaPublicacion: '', imagen: '', bloques: [{ tipo: 'p', textoEditor: '' }] }

// Gestiona la creación y edición de las publicaciones.
function AdminBlogsContainer() {
    const [contenido, setContenido] = useState({ blogs: [], categoriasBlog: [], detalles: {} })
    const [datos, setDatos] = useState(datosIniciales)
    const [idBlog, setIdBlog] = useState(null)
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [ocupado, setOcupado] = useState(false)
    const [cargandoImagen, setCargandoImagen] = useState(false)

    useEffect(() => {
        consultarBlogs().then(setContenido).catch(errorConsulta => setError(errorConsulta.message))
    }, [])

    function cambiar(campo, valor) {
        setDatos(actual => ({ ...actual, [campo]: valor }))
    }

    function cambiarBloque(indice, campo, valor) {
        setDatos(actual => ({ ...actual, bloques: actual.bloques.map((bloque, posicion) => {
            if (posicion !== indice) return bloque
            const bloqueActualizado = { tipo: bloque.tipo, textoEditor: bloque.textoEditor, [campo]: valor }
            if (campo === 'tipo' && valor !== 'lista') {
                bloqueActualizado.textoEditor = limpiarTextoBlog(bloqueActualizado.textoEditor)
            }
            return bloqueActualizado
        }) }))
    }

    function agregarBloque(indice) {
        setDatos(actual => {
            const bloques = [...actual.bloques]
            bloques.splice(indice + 1, 0, { tipo: 'p', textoEditor: '' })
            return { ...actual, bloques }
        })
    }

    function moverBloque(indice, desplazamiento) {
        const destino = indice + desplazamiento
        if (destino < 0 || destino >= datos.bloques.length) return
        const bloques = [...datos.bloques]
        const bloque = bloques[indice]
        bloques[indice] = bloques[destino]
        bloques[destino] = bloque
        setDatos(actual => ({ ...actual, bloques }))
    }

    function quitarBloque(indice) {
        setDatos(actual => ({ ...actual, bloques: actual.bloques.filter((bloque, posicion) => posicion !== indice) }))
    }

    function nuevo() {
        setDatos(datosIniciales)
        setIdBlog(null)
        setError('')
        setMensaje('')
    }

    function editar(blog) {
        const bloques = (contenido.detalles[blog.id] || []).map(bloque => {
            let textoEditor = bloque.texto || ''
            if (bloque.tipo === 'lista') {
                textoEditor = bloque.items.map(elemento => elemento.texto).join('\n')
            }
            return { tipo: bloque.tipo, textoEditor }
        })
        setIdBlog(blog.id)
        setDatos({ titulo: blog.titulo, resumen: blog.resumen, idCategoriaBlog: contenido.categoriasBlog.find(categoria => categoria.valor === blog.categoria).idCategoriaBlog, fechaPublicacion: blog.fechaPublicacion.split('/').reverse().join('-'), imagen: blog.imagen || '', bloques })
        setError('')
        setMensaje('')
    }

    async function guardar(evento) {
        evento.preventDefault()
        setError('')
        setMensaje('')
        if (cargandoImagen || ocupado) return
        if (!datos.titulo.trim() || !datos.resumen.trim() || !datos.idCategoriaBlog || !datos.fechaPublicacion || !datos.bloques.length || datos.bloques.some(bloque => !limpiarTextoBlog(bloque.textoEditor) || bloque.textoEditor.split('\n').some(texto => texto.length > 10000))) {
            setError('Revise los campos marcados antes de continuar. Complete el título, resumen, categoría, fecha y contenido (máximo 10000 caracteres por texto).')
            return
        }
        const bloques = datos.bloques.map(bloque => {
            if (bloque.tipo === 'lista') {
                const items = bloque.textoEditor.split('\n').map(limpiarTextoBlog).filter(Boolean).map(texto => ({ texto }))
                return { tipo: 'lista', items }
            }
            return { tipo: bloque.tipo, texto: limpiarTextoBlog(bloque.textoEditor) }
        })
        setOcupado(true)
        try {
            setContenido(await guardarBlog(idBlog, { ...datos, idCategoriaBlog: Number(datos.idCategoriaBlog), bloques }))
            nuevo()
            setMensaje('Blog guardado correctamente.')
        } catch (errorGuardado) {
            setError(errorGuardado.message)
        } finally {
            setOcupado(false)
        }
    }

    async function eliminar(id) {
        if (!window.confirm('¿Eliminar esta publicación?')) return
        setOcupado(true)
        try {
            setContenido(await eliminarBlog(id))
            nuevo()
            setMensaje('Blog eliminado correctamente.')
        } catch (errorEliminacion) {
            setError(errorEliminacion.message)
        } finally {
            setOcupado(false)
        }
    }

    return <LayoutAdmin titulo="Blogs" descripcion="Gestiona las publicaciones de Gas El Volcán.">
        <AdminBlogsContenido blogs={contenido.blogs} categorias={contenido.categoriasBlog} datos={datos} cambiar={cambiar} editar={editar} guardar={guardar} eliminar={eliminar} nuevo={nuevo} cambiarBloque={cambiarBloque} agregarBloque={agregarBloque} quitarBloque={quitarBloque} moverBloque={moverBloque} error={error} mensaje={mensaje} ocupado={ocupado} cargandoImagen={cargandoImagen} alCargarImagen={setCargandoImagen} />
    </LayoutAdmin>
}

export default AdminBlogsContainer
