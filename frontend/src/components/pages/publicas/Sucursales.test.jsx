import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import Sucursales from './Sucursales'

vi.mock('../../../containers/SucursalesContainer', () => ({
    default: ({ terminoBusqueda }) => <p>Consulta de zona: {terminoBusqueda}</p>
}))

describe('Búsquedas recibidas desde Inicio y navegación de sucursales', () => {
    // Correcta: Una búsqueda enviada por la portada debe actualizar el filtro al cambiar la dirección
    it('Correcta: Sincroniza la comuna de la URL al cambiar de búsqueda', () => {
        render(<MemoryRouter initialEntries={['/sucursales?buscar=Chill%C3%A1n']}>
            <Link to="/sucursales?buscar=San%20Carlos">Otra comuna</Link>
            <Routes><Route path="/sucursales" element={<Sucursales />} /></Routes>
        </MemoryRouter>)
        expect(screen.getByText('Consulta de zona: Chillán')).toBeInTheDocument()
        fireEvent.click(screen.getByText('Otra comuna'))
        expect(screen.getByText('Consulta de zona: San Carlos')).toBeInTheDocument()

        // La búsqueda procedente de la portada desplaza al formulario, no a otra sección
        cleanup()
        const desplazar = vi.fn()
        const anterior = HTMLElement.prototype.scrollIntoView
        HTMLElement.prototype.scrollIntoView = desplazar
        vi.stubGlobal('requestAnimationFrame', funcion => {
            funcion(0)
            return 21
        })
        const cancelar = vi.fn()
        vi.stubGlobal('cancelAnimationFrame', cancelar)
        const { unmount } = render(
            <MemoryRouter initialEntries={['/sucursales?buscar=Chillan#seccion-busqueda']}>
                <div id="seccion-busqueda">Formulario de búsqueda</div>
                <img className="imagen-banner" src="/banner-simulacion.png" alt="Banner" />
                <Routes>
                    <Route path="/sucursales" element={<Sucursales />} />
                </Routes>
            </MemoryRouter>
        )
        expect(desplazar).toHaveBeenCalledWith({
            block: 'start',
            behavior: 'instant'
        })
        fireEvent.load(screen.getByAltText('Banner'))
        expect(desplazar).toHaveBeenCalled()
        unmount()
        expect(cancelar).toHaveBeenCalledWith(21)
        vi.unstubAllGlobals()
        if (anterior) {
            HTMLElement.prototype.scrollIntoView = anterior
        } else {
            delete HTMLElement.prototype.scrollIntoView
        }
    })

    // Incorrecta: Un enlace compartido sin texto visible no representa una localidad consultable
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: Ignora búsquedas compuestas solamente por caracteres invisibles', () => {
        render(<MemoryRouter initialEntries={['/sucursales?buscar=%E2%80%8B']}><Sucursales /></MemoryRouter>)
        expect(screen.queryByText(/Consulta de zona:/)).not.toBeInTheDocument()
    })
})
