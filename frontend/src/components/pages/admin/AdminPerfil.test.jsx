import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminPerfil from './AdminPerfil'

const datos = vi.hoisted(() => ({
    usuario: { id: 7, nombre: 'Elena', apellidoPaterno: 'Rojas', rut: '123456785', correo: 'elena.rojas@gmail.com', telefono: '912345678' },
    guardar: vi.fn(() => ({ exito: true, mensaje: 'Perfil actualizado.' })),
    cambiar: vi.fn(() => ({ exito: true, mensaje: 'Contraseña actualizada.' }))
}))
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: () => ({ usuarioActual: datos.usuario, actualizarPerfil: datos.guardar, cambiarPassword: datos.cambiar })
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

describe('Perfil administrativo, datos de la cuenta y seguridad', () => {
    // Correcta: Cambiar de sección no debe mezclar el formulario personal con el de contraseña
    it('Correcta: Separa la edición del perfil del cambio de contraseña y conserva sus acciones', () => {
        datos.guardar.mockClear()
        datos.usuario = { id: 7, nombre: 'Elena', apellidoPaterno: 'Rojas', rut: '123456785', correo: 'elena.rojas@gmail.com', telefono: '912345678' }
        render(<MemoryRouter><AdminPerfil /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Mi perfil' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' })).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Contraseña y seguridad' }))
        expect(screen.getByRole('button', { name: 'ACTUALIZAR CONTRASEÑA' })).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'GUARDAR CAMBIOS' })).not.toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Datos personales' }))
        expect(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' })).toBeInTheDocument()
        expect(datos.guardar).not.toHaveBeenCalled()
    })

    // Incorrecta: La identidad puede desaparecer cuando una sesión expira en otra pestaña
    // Prueba corregida: Validar la cuenta activa y mostrar un acceso seguro antes de montar formularios personales
    it('Incorrecta: No deja la pantalla inutilizable si caduca la sesión administrativa', () => {
        datos.usuario = null
        expect(() => render(<MemoryRouter><AdminPerfil /></MemoryRouter>)).not.toThrow()
    })
})
