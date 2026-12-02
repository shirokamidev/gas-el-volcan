import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminNavegacion from './AdminNavegacion'

const datos = vi.hoisted(() => ({ cerrar: vi.fn(), usuario: { id: 1, rol: 'administrador', nombre: 'Admin Volcán' } }))
vi.mock('../../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: datos.usuario,
        cerrarSesion: datos.cerrar
    })
}))

describe('Menú lateral, navegación y cierre de sesión administrativa', () => {
    // Correcta: El menú debe mostrar los módulos de control y permitir abrir y cerrar el panel móvil
    it('Correcta: Mantiene los accesos de inventario y permite plegar la navegación', () => {
        render(<MemoryRouter initialEntries={['/admin/productos']}><AdminNavegacion /></MemoryRouter>)
        expect(screen.getByText('Lista de productos')).toBeInTheDocument()
        expect(screen.getByText('Productos críticos')).toBeInTheDocument()
        expect(screen.getByText('Mensajes de contacto')).toBeInTheDocument()
        const boton = screen.getByRole('button', { name: 'Abrir menú administrativo' })
        fireEvent.click(boton)
        expect(screen.getByRole('button', { name: 'Cerrar menú administrativo' })).toHaveAttribute('aria-expanded', 'true')
        fireEvent.click(screen.getByRole('button', { name: 'Cerrar menú administrativo' }))
        expect(screen.getByRole('button', { name: 'Abrir menú administrativo' })).toHaveAttribute('aria-expanded', 'false')

        // El control de escritorio debe permitir reducir y ampliar el menú nuevamente
        const controlEscritorio = screen.getByRole('button', { name: /^(Contraer|Expandir) menú$/ })
        const etiquetaInicial = controlEscritorio.getAttribute('aria-label')
        fireEvent.click(controlEscritorio)
        expect(controlEscritorio.getAttribute('aria-label')).not.toBe(etiquetaInicial)
        fireEvent.click(controlEscritorio)
        expect(controlEscritorio.getAttribute('aria-label')).toBe(etiquetaInicial)
        fireEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
        expect(datos.cerrar).toHaveBeenCalled()
    })

    // Correcta: El cierre de sesión administrativo dirige al formulario de ingreso
    it('Correcta: Redirige al inicio de sesión sin recargar la página', async () => {
        datos.cerrar.mockResolvedValue(true)
        render(<MemoryRouter initialEntries={['/admin']}><Routes>
            <Route path="/admin" element={<AdminNavegacion />} />
            <Route path="/login" element={<p>Formulario de ingreso</p>} />
        </Routes></MemoryRouter>)
        fireEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
        await waitFor(() => expect(screen.getByText('Formulario de ingreso')).toBeInTheDocument())
    })

    // Incorrecta: El panel no debería habilitarse si el usuario conectado deja de ser administrador
    // Prueba corregida: Validar los permisos antes de acceder a funciones administrativas y volver a comprobarlos al cambiar la sesión
    it('Incorrecta: Oculta módulos administrativos al perder el rol durante la sesión', () => {
        datos.usuario = { id: 1, rol: 'cliente', nombre: 'Usuario normal' }
        render(<MemoryRouter><AdminNavegacion /></MemoryRouter>)
        expect(screen.queryByText('Nuevo usuario')).not.toBeInTheDocument()
    })
})
