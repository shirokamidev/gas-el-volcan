import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route, Link } from 'react-router-dom'
import LayoutAdmin from './LayoutAdmin'

vi.mock('../organisms/AdminNavegacion', () => ({
    default: () => <nav aria-label="Administración">Menú</nav>
}))

describe('LayoutAdmin', () => {
    // Correcta: El contenido del módulo debe mostrarse dentro de la región principal
    it('Correcta: Muestra título y contenido independientes del menú', () => {
        render(<LayoutAdmin titulo="Reportes" descripcion="Datos de inventario"><p>Ventas</p></LayoutAdmin>)
        expect(screen.getByRole('heading', {
            name: 'Reportes'
        })).toBeInTheDocument()
        expect(screen.getByRole('main')).toHaveTextContent('Ventas')
    })

    // En una navegación interna la posición anterior del teclado no debe ocultar el nuevo contexto
    // Incorrecta: Se acepta trasladar el foco al contenido o anunciar el nuevo título en una región viva
    // Prueba corregida: Gestionar la navegación accesible una sola vez en el layout o su container
    it('Incorrecta: Comunica el cambio de módulo sin imponer un mecanismo único de accesibilidad', async () => {
        const usuario = userEvent.setup()
        render(
            <MemoryRouter initialEntries={['/admin']}>
                <Link to="/admin/reportes">Ir a reportes</Link>
                <Routes>
                    <Route path="/admin" element={<LayoutAdmin titulo="Dashboard" descripcion="Indicadores">Inicio</LayoutAdmin>} />
                    <Route path="/admin/reportes" element={<LayoutAdmin titulo="Reportes" descripcion="Ventas">Informe</LayoutAdmin>} />
                </Routes>
            </MemoryRouter>
        )
        await usuario.tab()
        await usuario.keyboard('{Enter}')

        const principal = screen.getByRole('main')
        const tituloNuevo = screen.getByRole('heading', { name: 'Reportes' })
        expect(principal).toHaveTextContent('Informe')
        expect(tituloNuevo).toBeInTheDocument()

        await waitFor(() => {
            const foco = document.activeElement
            const enfoqueEnNuevoContenido = foco === principal || principal.contains(foco)
            const anuncioActualizado = Array.from(document.querySelectorAll('[aria-live], [role="status"], [role="alert"]')).some(elemento => {
                return elemento.textContent.includes('Reportes')
            })
            expect(enfoqueEnNuevoContenido || anuncioActualizado).toBe(true)
        })
    })
})
