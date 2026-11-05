import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import AdminPerfilContenido from './AdminPerfilContenido'

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))
vi.mock('./FormularioPerfil', () => ({
    default: ({
        usuario
    }) => <p>Perfil: {usuario.nombre}</p>
}))
vi.mock('./FormularioSeguridad', () => ({
    default: () => <p>Protección de contraseña</p>
}))

const usuario = { id: 7, nombre: 'Elena Rojas', rol: 'administrador' }
const datos = { usuarioActual: usuario, actualizarPerfil: vi.fn(), cambiarPassword: vi.fn(),
    seccion: 'datos', setSeccion: vi.fn(), claseDatos: 'activa', claseSeguridad: '' }

describe('Preferencias administrativas y separación de formularios', () => {
    // Correcta: El perfil solo debe mostrar los campos del módulo seleccionado
    it('Correcta: Cambia entre datos personales y seguridad sin mezclar formularios', () => {
        const cambiar = vi.fn()
        const { rerender } = render(<AdminPerfilContenido {...datos} setSeccion={cambiar} />)
        expect(screen.getByText('Perfil: Elena Rojas')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Contraseña y seguridad' }))
        expect(cambiar).toHaveBeenCalledWith('seguridad')
        rerender(<AdminPerfilContenido {...datos} seccion="seguridad" setSeccion={cambiar} />)
        expect(screen.getByText('Protección de contraseña')).toBeInTheDocument()
        expect(screen.queryByText('Perfil: Elena Rojas')).not.toBeInTheDocument()
    })

    // Incorrecta: La página no debería caerse cuando expira la sesión antes de recibir los datos
    // Prueba corregida: Validar el perfil activo antes de permitir acciones de administración
    it('Incorrecta: Muestra un estado seguro al perder la identidad del administrador', () => {
        render(<AdminPerfilContenido {...datos} usuarioActual={null} />)
        expect(screen.getByText('Mi perfil')).toBeInTheDocument()
    })
})
