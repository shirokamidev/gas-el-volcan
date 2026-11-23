import { solicitar } from './api'
import { establecerDatos as establecerBlogs } from './blogsApi'
import { establecerDatos as establecerDetalles } from './detallesBlogsApi'

// Actualiza las publicaciones y sus detalles desde el servidor.
export async function consultarBlogs() {
    const contenido = await solicitar('/contenidos')
    establecerBlogs(contenido.blogs)
    establecerDetalles(contenido.detalles)
    return contenido
}

// Guarda una publicación y vuelve a consultar el listado.
export async function guardarBlog(idBlog, datos) {
    if (idBlog) {
        await solicitar(`/contenidos/blogs/${idBlog}`, 'PUT', datos)
    } else {
        await solicitar('/contenidos/blogs', 'POST', datos)
    }
    return consultarBlogs()
}

// Elimina una publicación y actualiza el listado.
export async function eliminarBlog(idBlog) {
    await solicitar(`/contenidos/blogs/${idBlog}`, 'DELETE')
    return consultarBlogs()
}
