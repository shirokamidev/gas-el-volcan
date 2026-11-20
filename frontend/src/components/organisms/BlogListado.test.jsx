import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import BlogListado from './BlogListado'

function mostrar(noticias, hayFiltros = false) {
    const funciones = { setBusqueda: vi.fn(), setCategoria: vi.fn(), setFecha: vi.fn(), buscar: vi.fn(evento => evento.preventDefault()), limpiar: vi.fn() }
    render(<MemoryRouter><BlogListado busqueda="" categoria="todos" fecha="todos" hayFiltros={hayFiltros} noticias={noticias} {...funciones} /></MemoryRouter>)
    return funciones
}

describe('Búsqueda y resultados de blogs', () => {
    // Correcta: Un resultado vacío debe informar la situación y permitir restablecer los filtros
    it('Correcta: Mantiene la búsqueda disponible cuando no existen coincidencias', async () => {
        const funciones = mostrar([], true)
        expect(screen.getByText(/No se encontraron blogs/)).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Resultados de búsqueda' })).toBeInTheDocument()
        expect(screen.queryByRole('heading', { name: 'Últimos blogs' })).not.toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: /Restablecer filtros/i }))
        expect(funciones.limpiar).toHaveBeenCalledTimes(1)

        const noticia = {
            id: 40, titulo: 'Uso seguro del gas', resumen: 'Revisión preventiva',
            descripcionImagen: 'Familia en el hogar', imagen: '/images/blog/seguridad.jpg',
            fechaPublicacion: '27/10/2026', nombreCategoria: 'Comunidad'
        }
        cleanup()
        const funcionesListado = mostrar([noticia])
        expect(screen.getByRole('heading', { name: 'Últimos blogs' })).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Restablecer filtros' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Seguir leyendo/i })).toHaveAttribute('href', '/blogs/40')
        fireEvent.change(screen.getByLabelText('Buscar blog'), { target: { value: 'seguridad' } })
        fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'comunidad' } })
        fireEvent.change(screen.getByLabelText('Año'), { target: { value: '2026' } })
        fireEvent.click(screen.getByRole('button', { name: 'FILTRAR' }))
        expect(funcionesListado.setBusqueda).toHaveBeenCalledWith('seguridad')
        expect(funcionesListado.setCategoria).toHaveBeenCalledWith('comunidad')
        expect(funcionesListado.setFecha).toHaveBeenCalledWith('2026')
        expect(funcionesListado.buscar).toHaveBeenCalledTimes(1)
        fireEvent.click(screen.getByRole('button', { name: 'Buscar blogs' }))
        expect(funcionesListado.buscar).toHaveBeenCalledTimes(2)
    })

    // Incorrecta: Un registro de noticias no disponible no debe interrumpir toda la página pública
    // Prueba corregida: Tratar una colección de noticias nula como una lista vacía sin perder los filtros
    it('Incorrecta: Informa resultados vacíos cuando la lista recuperada es nula', () => {
        mostrar(null)
        expect(screen.getByText(/No se encontraron blogs/)).toBeInTheDocument()
    })
})
