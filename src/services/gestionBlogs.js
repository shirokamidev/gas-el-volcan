import blogsData from '../data/blogsData'
import detallesBlogsData from '../data/detallesBlogsData'
import categoriasBlogsData from '../data/categoriasBlogsData'
import { unirFragmentosBlog } from '../utils/formatoBlog'

const CLAVE_BLOGS = 'contenidoBlogsVolcan'

// Conserva los formatos originales al preparar los bloques de las publicaciones
function prepararTexto(bloque) {
    if (Array.isArray(bloque.fragmentos) && bloque.fragmentos.length > 0) return unirFragmentosBlog(bloque.fragmentos)
    return bloque.texto || ''
}

function prepararDetalles() {
    const detalles = {}
    Object.keys(detallesBlogsData).forEach(id => {
        detalles[id] = detallesBlogsData[id].map(bloque => {
            if (bloque.tipo === 'lista') return { tipo: 'lista', items: bloque.items.map(item => ({ texto: prepararTexto(item) })) }
            return { tipo: bloque.tipo, texto: prepararTexto(bloque) }
        })
    })
    return detalles
}

// Recupera las publicaciones y sus bloques asociados por identificador
export function cargarContenidoBlogs() {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_BLOGS))
        if (guardado && Array.isArray(guardado.blogs) && guardado.detalles) return { ...guardado, categoriasBlog: categoriasBlogsData }
    } catch (error) {
        console.warn('No se pudieron recuperar las publicaciones.', error)
    }
    return { blogs: [...blogsData], detalles: prepararDetalles(), categoriasBlog: categoriasBlogsData }
}

export async function consultarBlogs() {
    return cargarContenidoBlogs()
}

function guardarContenido(contenido) {
    try {
        localStorage.setItem(CLAVE_BLOGS, JSON.stringify({ blogs: contenido.blogs, detalles: contenido.detalles }))
    } catch (error) {
        throw new Error('No se pudieron guardar las publicaciones. Revisa el espacio disponible del navegador.')
    }
    return contenido
}

// Registra o actualiza la publicación y sus bloques en una sola operación
export async function guardarBlog(idBlog, datos) {
    const contenido = cargarContenidoBlogs()
    const categoria = categoriasBlogsData.find(item => item.idCategoriaBlog === Number(datos.idCategoriaBlog))
    if (!categoria) throw new Error('Selecciona una categoría válida.')
    let id = idBlog
    if (!id) id = Math.max(0, ...contenido.blogs.map(blog => blog.id)) + 1
    const anterior = contenido.blogs.find(blog => blog.id === id) || {}
    const blog = {
        ...anterior, id, titulo: datos.titulo.trim(), resumen: datos.resumen.trim(), categoria: categoria.valor,
        nombreCategoria: categoria.nombreCategoria, fecha: datos.fechaPublicacion.slice(0, 4),
        fechaPublicacion: datos.fechaPublicacion.split('-').reverse().join('/'), imagen: datos.imagen || '/images/productos/sin-imagen.svg',
        descripcionImagen: datos.titulo.trim(), enlace: `/blogs/${id}`
    }
    contenido.blogs = contenido.blogs.filter(item => item.id !== id)
    contenido.blogs.push(blog)
    contenido.detalles[id] = datos.bloques
    return guardarContenido(contenido)
}

// Elimina el artículo y los bloques que le pertenecen
export async function eliminarBlog(id) {
    const contenido = cargarContenidoBlogs()
    contenido.blogs = contenido.blogs.filter(blog => blog.id !== id)
    delete contenido.detalles[id]
    return guardarContenido(contenido)
}
