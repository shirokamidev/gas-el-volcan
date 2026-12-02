import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import NavBar from './NavBar'

const props = { totalItems: 4, usuarioActual: null, cerrarSesion: vi.fn(), menuAbierto: false, setMenuAbierto: vi.fn(), cerrarMenu: vi.fn() }
describe('Navegación pública y permisos visibles por cuenta', () => {
    // Correcta: La barra mantiene las rutas de compra y rastreo tanto con sesión como sin ella
    it('Correcta: Conserva los enlaces públicos y refleja unidades del carrito', () => {
        const { rerender } = render(<MemoryRouter><NavBar {...props} /></MemoryRouter>)
        expect(screen.getByRole('link', { name: 'Carrito (4)' })).toBeInTheDocument()
        expect(screen.getByText('RASTREAR PEDIDO')).toBeInTheDocument()
        expect(screen.getByText('CARRITO')).toBeInTheDocument()
        rerender(<MemoryRouter><NavBar {...props} escritorioAmplio={true} /></MemoryRouter>)
        expect(screen.getByText('SUCURSAL VIRTUAL')).toBeInTheDocument()
        expect(screen.getAllByText(/RASTREAR PEDIDO/i).length).toBeGreaterThan(0)
        expect(screen.getAllByText(/INICIAR SESIÓN/i).length).toBeGreaterThan(0)
    })

    // Correcta: El cierre de sesión dirige al ingreso sin recargar la tienda
    it('Correcta: Vuelve al inicio de sesión después de cerrar la sesión', async () => {
        const cerrarSesion = vi.fn().mockResolvedValue(true)
        render(<MemoryRouter><Routes>
            <Route path="/" element={<NavBar {...props} usuarioActual={{ id: 3, rol: 'cliente', nombre: 'Camila' }} cerrarSesion={cerrarSesion} />} />
            <Route path="/login" element={<p>Formulario de ingreso</p>} />
        </Routes></MemoryRouter>)
        fireEvent.click(screen.getByText('CERRAR SESIÓN'))
        await waitFor(() => expect(screen.getByText('Formulario de ingreso')).toBeInTheDocument())
    })

    // Incorrecta: Una cuenta con el rol modificado en memoria no debería mostrar administración sin revalidarlo
    // Prueba corregida: Validar los permisos antes de acceder a funciones administrativas y volver a comprobarlos al cambiar la sesión
    it('Incorrecta: No expone el panel administrativo solo por un rol alterado en la sesión', () => {
        render(<MemoryRouter><NavBar {...props} usuarioActual={{ id: 7, rol: 'administrador', nombre: 'Cliente alterado' }} /></MemoryRouter>)
        expect(screen.queryAllByText(/DASHBOARD/i)).toHaveLength(0)
    })
})
