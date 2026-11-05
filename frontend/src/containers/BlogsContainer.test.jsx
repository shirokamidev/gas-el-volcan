import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useNavigate } from 'react-router-dom'
import BlogsContainer from './BlogsContainer'

vi.mock('../data/blogsData', () => ({ default: [
    { id: 1, titulo: 'Seguridad en casa', resumen: 'Revisión de cilindros', categoria: 'negocio', fecha: '2026', imagen: 'uno.jpg', descripcionImagen: 'Uno', fechaPublicacion: '10/10/2026', nombreCategoria: 'Nuestro Negocio' },
    { id: 2, titulo: 'Jornada vecinal', resumen: 'Participación comunitaria', categoria: 'comunidad', fecha: '2026', imagen: 'dos.jpg', descripcionImagen: 'Dos', fechaPublicacion: '12/10/2026', nombreCategoria: 'Comunidad' }
] }))

function CambiarRuta() {
    const navegar = useNavigate()
    return <button onClick={() => navegar('/blogs?categoria=comunidad')}>Abrir enlace de comunidad</button>
}

describe('Filtro de blogs y enlaces compartidos', () => {
    // Correcta: La categoría elegida conserva solamente las noticias de su clasificación
    it('Correcta: Filtra las noticias desde las opciones de búsqueda', async () => {
        render(<MemoryRouter><BlogsContainer /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Últimos blogs' })).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Restablecer filtros' })).not.toBeInTheDocument()
        expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument()
        await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'negocio')
        expect(screen.getByText('Seguridad en casa')).toBeInTheDocument()
        expect(screen.queryByText('Jornada vecinal')).not.toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Resultados de búsqueda' })).toBeInTheDocument()
        expect(screen.queryByRole('heading', { name: 'Últimos blogs' })).not.toBeInTheDocument()

        // La selección de otro año debe vaciar los resultados sin modificar las noticias
        await userEvent.selectOptions(screen.getByLabelText('Año'), '2025')
        expect(screen.getByText('No se encontraron blogs con los filtros seleccionados.')).toBeInTheDocument()
        await userEvent.selectOptions(screen.getByLabelText('Año'), '2026')
        expect(screen.getByText('Seguridad en casa')).toBeInTheDocument()

        // Al restablecer, regresan las noticias y se puede buscar por el resumen
        await userEvent.click(screen.getByRole('button', { name: 'Restablecer filtros' }))
        expect(screen.getByText('Jornada vecinal')).toBeInTheDocument()
        await userEvent.type(screen.getByLabelText('Buscar blog'), 'REVISIÓN')
        await userEvent.click(screen.getByRole('button', { name: 'Buscar blogs' }))
        expect(screen.getByText('Seguridad en casa')).toBeInTheDocument()
        expect(screen.queryByText('Jornada vecinal')).not.toBeInTheDocument()

        // El término sin coincidencias y el formulario vacío recorren sus salidas normales
        await userEvent.clear(screen.getByLabelText('Buscar blog'))
        await userEvent.type(screen.getByLabelText('Buscar blog'), 'sin coincidencias')
        await userEvent.click(screen.getByRole('button', { name: 'FILTRAR' }))
        expect(screen.getByText('No se encontraron blogs con los filtros seleccionados.')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'Restablecer filtros' }))
        const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {})
        await userEvent.click(screen.getByRole('button', { name: 'FILTRAR' }))
        expect(alerta).toHaveBeenCalledWith('Ingresa un término o selecciona un filtro para buscar.')
        alerta.mockRestore()

        // Un enlace de categoría vuelve al listado con el filtro correspondiente
        cleanup()
        render(<MemoryRouter initialEntries={['/blogs?categoria=negocio#filtros-blogs']}><BlogsContainer /></MemoryRouter>)
        expect(screen.getByLabelText('Categoría')).toHaveValue('negocio')
        expect(screen.getByRole('heading', { name: 'Resultados de búsqueda' })).toBeInTheDocument()
        expect(screen.getByText('Seguridad en casa')).toBeInTheDocument()
        expect(screen.queryByText('Jornada vecinal')).not.toBeInTheDocument()
    })

    // Incorrecta: El enlace compartido debe cambiar los filtros aunque la vista permanezca montada
    // Prueba corregida: Sincronizar las categorías del inventario con los filtros y sus identificadores persistidos
    it('Incorrecta: Sincroniza la categoría al navegar a otro enlace de blogs', async () => {
        render(<MemoryRouter initialEntries={['/blogs?categoria=negocio']}><CambiarRuta /><BlogsContainer /></MemoryRouter>)
        await userEvent.click(screen.getByRole('button', { name: 'Abrir enlace de comunidad' }))
        expect(screen.getByText('Jornada vecinal')).toBeInTheDocument()
        expect(screen.queryByText('Seguridad en casa')).not.toBeInTheDocument()
    })
})
