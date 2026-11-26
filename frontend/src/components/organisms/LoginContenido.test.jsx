import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LoginContenido from './LoginContenido'

const acciones = { validarCampo: vi.fn(), handleLogin: vi.fn(evento => evento.preventDefault()), actualizarCorreo: vi.fn(), actualizarPassword: vi.fn(), recuperarPassword: vi.fn() }
const props = { correoLogin: 'elena.rojas@gmail.com', passwordLogin: 'demo1234', errores: {}, mensajeLogin: '', mensajeRecuperacion: '', mensajeInicial: '', ...acciones }
describe('Formulario de autenticación y recuperación de acceso', () => {
    // Correcta: El usuario debe poder abrir el registro sin perder las funciones de ingreso y recuperación
    it('Correcta: Expone las acciones de acceso y conserva el vínculo al registro', () => {
        render(<MemoryRouter><LoginContenido {...props} /></MemoryRouter>)
        fireEvent.click(screen.getByRole('button', { name: /Ingresar/i }))
        expect(acciones.handleLogin).toHaveBeenCalled()
        fireEvent.click(screen.getByRole('button', { name: /Olvidaste/i }))
        expect(acciones.recuperarPassword).toHaveBeenCalled()
        expect(screen.getByRole('link', { name: /Registrarme/i })).toHaveAttribute('href', '/registro')
        expect(screen.getByText('Solo correos con @duoc.cl, @profesor.duoc.cl y @gmail.com')).toBeInTheDocument()
        fireEvent.change(screen.getByLabelText('Correo electrónico'), {
            target: { value: 'nuevo@duoc.cl' }
        })
        expect(acciones.actualizarCorreo).toHaveBeenCalledWith('nuevo@duoc.cl')
        fireEvent.blur(screen.getByLabelText('Correo electrónico'))
        expect(acciones.validarCampo).toHaveBeenCalledWith('correoLogin', props.correoLogin)
        cleanup()
        render(
            <MemoryRouter>
                <LoginContenido
                    {...props}
                    errores={{ correoLogin: 'El correo no está permitido.' }}
                    mensajeRecuperacion="Para recuperar tu acceso, comunícate con el administrador o utiliza la sección Contacto."
                />
            </MemoryRouter>
        )
        expect(screen.getByText('El correo no está permitido.')).toBeInTheDocument()
        expect(screen.getByText('Para recuperar tu acceso, comunícate con el administrador o utiliza la sección Contacto.')).toBeInTheDocument()
    })

    // Incorrecta: Los avisos de autenticación no deben etiquetar un ingreso fallido como éxito
    // Prueba corregida: Recibir una condición de éxito explícita en lugar de deducirla de la coincidencia entre mensajes
    it('Incorrecta: No anuncia éxito cuando el aviso de sesión inicial coincide con un error', () => {
        render(<MemoryRouter><LoginContenido {...props} mensajeLogin="Clave incorrecta" mensajeInicial="Clave incorrecta" /></MemoryRouter>)
        expect(screen.getByRole('status')).not.toHaveClass('exito')
    })
})
