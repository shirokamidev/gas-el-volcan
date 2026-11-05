import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import AdminPerfilContainer from './AdminPerfilContainer'

const estado = vi.hoisted(() => ({
    usuario: { id: 1, nombre: 'Elena', rol: 'administrador' },
    guardar: vi.fn(),
    cambiarClave: vi.fn()
}))

vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: estado.usuario,
        actualizarPerfil: estado.guardar,
        cambiarPassword: estado.cambiarClave
    })
}))

// Se simula la presentación para comprobar qué estado y acciones entrega el contenedor
vi.mock('../components/organisms/AdminPerfilContenido', () => ({
    default: function PerfilSimulado(props) {
        return (
            <section data-testid="perfil-administrativo">
                <output data-testid="seccion-activa">{props.seccion}</output>
                <output data-testid="clase-datos">{props.claseDatos}</output>
                <output data-testid="clase-seguridad">{props.claseSeguridad}</output>
                <button type="button" onClick={() => props.setSeccion('seguridad')}>
                    Cambiar a seguridad
                </button>
                <button type="button" onClick={() => props.setSeccion('datos')}>
                    Volver a los datos
                </button>
                <button type="button" onClick={() => props.setSeccion('otra')}>
                    Abrir sección desconocida
                </button>
                <button type="button" onClick={() => props.actualizarPerfil({ nombre: 'Elena María' })}>
                    Guardar perfil
                </button>
            </section>
        )
    }
}))

describe('Selección de módulos del perfil administrativo', () => {
    // Correcta: El contenedor conserva una única sección y entrega la operación real de guardado
    it('Correcta: Alterna los formularios y mantiene las acciones de la cuenta', () => {
        estado.guardar.mockClear()
        render(<AdminPerfilContainer />)
        expect(screen.getByTestId('seccion-activa')).toHaveTextContent('datos')
        expect(screen.getByTestId('clase-datos')).toHaveTextContent('activo')

        fireEvent.click(screen.getByRole('button', { name: 'Cambiar a seguridad' }))
        expect(screen.getByTestId('seccion-activa')).toHaveTextContent('seguridad')
        expect(screen.getByTestId('clase-seguridad')).toHaveTextContent('activo')
        fireEvent.click(screen.getByRole('button', { name: 'Volver a los datos' }))
        expect(screen.getByTestId('seccion-activa')).toHaveTextContent('datos')
        fireEvent.click(screen.getByRole('button', { name: 'Guardar perfil' }))
        expect(estado.guardar).toHaveBeenCalledWith({ nombre: 'Elena María' })
    })

    // Incorrecta: Una sección fuera del menú no debe sustituir el formulario de datos o seguridad
    // Prueba corregida: Comprobar que el nombre recibido pertenezca a las secciones habilitadas
    it('Incorrecta: Conserva la sección activa cuando recibe un identificador desconocido', () => {
        render(<AdminPerfilContainer />)
        fireEvent.click(screen.getByRole('button', { name: 'Abrir sección desconocida' }))
        expect(screen.getByTestId('seccion-activa')).toHaveTextContent('datos')
    })
})
