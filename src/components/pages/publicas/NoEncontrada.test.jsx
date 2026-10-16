import { Link } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import NoEncontrada from './NoEncontrada'
describe('NoEncontrada', () => {
    // Correcta: Una ruta no encontrada debe ofrecer navegación de recuperación
    it('Correcta: Presenta opciones útiles sin cabecera ni footer globales', () => {
        render(<MemoryRouter><NoEncontrada /></MemoryRouter>)
        expect(screen.getByRole('heading', {
            name: 'Ups, esta página no existe'
        })).toBeInTheDocument()
        expect(screen.getByRole('link', {
            name: /VER PRODUCTOS/
        })).toHaveAttribute('href', '/productos')
    })

    // Incorrecta: En una navegación SPA, la pestaña debe identificar correctamente la página de error
    // Prueba corregida: Actualizar el título del documento al entrar a la ruta desconocida
    it('Incorrecta: Actualiza el título del navegador al llegar a una ruta 404', async () => {
        const anterior = document.title
        document.title = 'Catálogo | Gas El Volcán'
        try {
            const usuario = userEvent.setup()
            render(
                <MemoryRouter initialEntries={['/productos']}>
                    <Routes>
                        <Route path="/productos" element={<Link to="/ruta-desconocida">Abrir vínculo roto</Link>} />
                        <Route path="*" element={<NoEncontrada />} />
                    </Routes>
                </MemoryRouter>
            )
            await usuario.click(screen.getByRole('link', { name: 'Abrir vínculo roto' }))
            expect(screen.getByRole('heading', { name: 'Ups, esta página no existe' })).toBeInTheDocument()
            expect(document.title).toMatch(/404|no encontrada|no existe/i)
            expect(document.title).toMatch(/Gas El Volcán/i)
        } finally {
            document.title = anterior
        }
    })
})
