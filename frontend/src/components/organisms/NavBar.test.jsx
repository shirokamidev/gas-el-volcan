import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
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

    // Incorrecta: Una cuenta con el rol modificado en memoria no debería mostrar administración sin revalidarlo
    // Prueba corregida: Validar los permisos antes de acceder a funciones administrativas y volver a comprobarlos al cambiar la sesión
    it('Incorrecta: No expone el panel administrativo solo por un rol alterado en la sesión', () => {
        render(<MemoryRouter><NavBar {...props} usuarioActual={{ id: 7, rol: 'administrador', nombre: 'Cliente alterado' }} /></MemoryRouter>)
        expect(screen.queryAllByText(/DASHBOARD/i)).toHaveLength(0)
    })
    // Correcta: El acceso superior conserva el icono y no muestra la fotografía de perfil
    it('Correcta: Mantiene el acceso Mi perfil sin mostrar la fotografía', () => {
        render(<MemoryRouter><NavBar {...props} escritorioAmplio usuarioActual={{ id: 7, rol: 'cliente', imagenUsuario: '/images/perfiles/rocio.jpg' }} /></MemoryRouter>)
        expect(screen.getByText('MI PERFIL')).toBeInTheDocument()
        expect(screen.getAllByRole('img')).toHaveLength(1)
    })
})
