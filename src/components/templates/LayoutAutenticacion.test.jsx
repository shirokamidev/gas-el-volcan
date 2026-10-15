import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AuthProvider from '../../context/AuthProvider'
import LayoutAutenticacion from './LayoutAutenticacion'
import LayoutAutenticacionContainer from '../../containers/LayoutAutenticacionContainer'
import { useAuth } from '../../hooks/useAuth'

const cliente = {
    id: 87, rut: '123456785', nombre: 'Elena', apellidoPaterno: 'Rojas',
    correo: 'elena.rojas@gmail.com', password: 'clave123', rol: 'cliente'
}

describe('LayoutAutenticacion y experiencia de ingreso de Sucursal Virtual', () => {
    beforeEach(() => {
        localStorage.clear()
        sessionStorage.clear()
    })

    // Correcta: Muestra el formulario y la navegación recibidos
    it('Correcta: Muestra el formulario y la navegación recibidos', () => {
        render(<LayoutAutenticacion tipo="login" navegacion={<nav>Acceso</nav>}>
            <h1>Iniciar sesión</h1>
        </LayoutAutenticacion>)
        expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
        expect(screen.getByRole('navigation')).toHaveTextContent('Acceso')
    })

    // Incorrecta: Una sesión antigua no debe seguir activa después de cambiar la contraseña en otra pestaña
    // Prueba corregida: Comparar la sesión recuperada con las credenciales vigentes antes de permitir el acceso
    it('Incorrecta: La Sucursal Virtual no reanuda una sesión que quedó obsoleta tras cambiar la contraseña', () => {
        sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify(cliente))
        localStorage.setItem('usuariosVolcan', JSON.stringify([
            { ...cliente, password: 'claveNueva' }
        ]))
        function IdentidadVisible() {
            const { usuarioActual } = useAuth()
            return <output aria-label="Estado de autenticación">
                {usuarioActual && 'Sesión vigente'}
                {!usuarioActual && 'Sesión cerrada'}
            </output>
        }
        render(<MemoryRouter>
            <AuthProvider>
                <LayoutAutenticacionContainer tipo="login">
                    <IdentidadVisible />
                </LayoutAutenticacionContainer>
            </AuthProvider>
        </MemoryRouter>)
        expect(screen.getByRole('status', { name: 'Estado de autenticación' })).toHaveTextContent('Sesión cerrada')
        expect(sessionStorage.getItem('accesoUsuarioVolcan')).toBeNull()
    })
})
