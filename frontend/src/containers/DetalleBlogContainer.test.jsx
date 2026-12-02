import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import DetalleBlogContainer from './DetalleBlogContainer'
import blogsData from '../services/blogsApi'

const datos = vi.hoisted(() => ({ id: '1' }))
vi.mock('react-router-dom', async original => ({
    ...(await original()),
    useParams: () => ({
        id: datos.id
    })
}))
vi.mock('../components/organisms/DetalleBlogContenido', () => ({ default: propiedades => <section>
    <output data-testid="noticia">{propiedades.noticia && propiedades.noticia.titulo}{!propiedades.noticia && 'No encontrada'}</output>
    <output data-testid="contenido">{propiedades.contenido.length}</output>
    <button onClick={propiedades.compartir}>Copiar enlace</button>
</section> }))

describe('Artículos del blog y enlaces para compartir', () => {
    // Correcta: Un artículo existente debe recuperar su noticia y cuerpo desde la misma clave
    it('Correcta: Resuelve el detalle existente con su contenido editorial', () => {
        datos.id = String(blogsData[0].id)
        render(<DetalleBlogContainer />)
        expect(screen.getByTestId('noticia')).not.toHaveTextContent('No encontrada')
    })

    // Incorrecta: Un enlace compartido debe omitir los fragmentos internos de la página
    // Prueba corregida: Copiar únicamente la dirección pública del artículo, sin el fragmento de navegación
    it('Incorrecta: Excluye el fragmento privado de navegación del enlace compartido', async () => {
        datos.id = String(blogsData[0].id)
        render(<DetalleBlogContainer />)
        const escribir = vi.fn().mockResolvedValue(undefined)
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: escribir } })
        window.history.replaceState({}, '', '/blogs/1#dato-privado')
        vi.stubGlobal('alert', vi.fn())
        fireEvent.click(screen.getByText('Copiar enlace'))
        await waitFor(() => expect(escribir).toHaveBeenCalled())
        expect(escribir).toHaveBeenCalledWith(expect.not.stringContaining('#dato-privado'))
    })
})
