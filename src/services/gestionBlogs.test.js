import { beforeEach, describe, expect, it } from 'vitest'
import { cargarContenidoBlogs, guardarBlog, eliminarBlog } from './gestionBlogs'

beforeEach(() => localStorage.removeItem('contenidoBlogsVolcan'))

const datos = { titulo: 'Noticia de prueba', resumen: 'Resumen de prueba', idCategoriaBlog: 1, fechaPublicacion: '2026-11-30', imagen: '', bloques: [{ tipo: 'p', texto: 'Texto **destacado**' }] }

describe('Publicaciones y bloques de contenido local', () => {
    // Correcta: Crear, editar y eliminar una publicación conserva sus bloques asociados
    it('Correcta: Mantiene la relación entre publicaciones y bloques', async () => {
        const iniciales = cargarContenidoBlogs().blogs.length
        const contenido = await guardarBlog(null, datos)
        const blog = contenido.blogs.find(item => item.titulo === datos.titulo)
        expect(contenido.detalles[blog.id]).toEqual(datos.bloques)
        await guardarBlog(blog.id, { ...datos, titulo: 'Noticia editada' })
        expect(cargarContenidoBlogs().blogs.find(item => item.id === blog.id).titulo).toBe('Noticia editada')
        const actualizado = await eliminarBlog(blog.id)
        expect(actualizado.blogs).toHaveLength(iniciales)
        expect(actualizado.detalles[blog.id]).toBeUndefined()
    })

    // Incorrecta: Una categoría desconocida no debe generar una publicación
    it('Incorrecta: Rechaza categorías inexistentes', async () => {
        await expect(guardarBlog(null, { ...datos, idCategoriaBlog: 99 })).rejects.toThrow()
    })
})
