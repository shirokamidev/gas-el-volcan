import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DetalleBlogContenido from './DetalleBlogContenido'

const noticia = { id: 8, titulo: 'Seguridad del gas en invierno', categoria: 'seguridad', nombreCategoria: 'Seguridad', fechaPublicacion: '10-10-2026', imagen: '/imagen.jpg', descripcionImagen: 'Cilindro azul' }
const contenido = [{ tipo: 'h2', texto: 'Consejos de seguridad' }, { tipo: 'lista', items: [{ texto: 'Revisar las conexiones' }, { texto: 'Ventilar los espacios' }] }, { tipo: 'p', texto: 'Se recomienda revisar el equipo.' }]

describe('Lectura y distribución de los contenidos de un blog', () => {
    // Correcta: La vista respeta títulos, listas de prevención y enlaces accesibles al compartir
    it('Correcta: Presenta un artículo con jerarquía editorial y activa la copia de enlaces', () => {
        const compartir = vi.fn()

        // Si el artículo fue retirado se conserva un acceso al listado
        render(<MemoryRouter><DetalleBlogContenido noticia={null} contenido={[]} compartir={compartir} /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Noticia no encontrada' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'VOLVER A BLOGS' })).toHaveAttribute('href', '/blogs')
        cleanup()

        // El primer párrafo, los subtítulos y las listas admiten énfasis sin HTML inseguro
        const bloques = [
            { tipo: 'p', texto: 'Introducción a la seguridad doméstica.' },
            ...contenido,
            { tipo: 'p', fragmentos: [
                { texto: 'Revise ', negrita: false },
                { texto: 'las conexiones', negrita: true }
            ] }
        ]
        render(<MemoryRouter><DetalleBlogContenido noticia={noticia} contenido={bloques} compartir={compartir} /></MemoryRouter>)
        expect(screen.getByText('Introducción a la seguridad doméstica.')).toHaveClass('texto-intro')
        expect(screen.getByText('las conexiones')).toHaveProperty('tagName', 'STRONG')
        expect(screen.getByRole('heading', { name: 'Consejos de seguridad' }).querySelector('strong')).toHaveTextContent('Consejos de seguridad')
        expect(screen.getByText('Ventilar los espacios')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Seguridad' })).toHaveAttribute('href', '/blogs?categoria=seguridad#filtros-blogs')
        expect(screen.getByRole('link', { name: '2026' })).toHaveAttribute('href', '/blogs?categoria=seguridad&fecha=2026#filtros-blogs')
        expect(screen.getByRole('link', { name: '2026' }).closest('nav')).toHaveAttribute('aria-label', 'Ruta de navegación')
        expect(screen.getByRole('link', { name: 'VOLVER A TODOS LOS BLOGS' })).toHaveAttribute('href', '/blogs')
        expect(screen.getByText(noticia.titulo, { selector: '[aria-current="page"]' })).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Copiar enlace' }))
        expect(compartir).toHaveBeenCalledOnce()
    })

    // Incorrecta: El detalle no debe interrumpirse si una lista recuperada viene con elementos nulos
    // Prueba corregida: Excluir los bloques nulos antes de procesar el cuerpo del artículo
    it('Incorrecta: Ignora bloques ilegibles y conserva las recomendaciones válidas', () => {
        render(<MemoryRouter><DetalleBlogContenido noticia={noticia} contenido={[null, ...contenido]} compartir={vi.fn()} /></MemoryRouter>)
        expect(screen.getByText('Ventilar los espacios')).toBeInTheDocument()
    })
})
