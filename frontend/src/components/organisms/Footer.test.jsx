import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, renderHook, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer'
import useCerrarAvisosFuera from '../../hooks/useCerrarAvisosFuera'

const sesion = vi.hoisted(() => ({ usuarioActual: null, actualizarPerfil: vi.fn() }))
vi.mock('../../hooks/useAuth', () => ({ useAuth: () => sesion }))

beforeEach(() => {
    sesion.usuarioActual = null
    sesion.actualizarPerfil.mockReset()
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('Preferencias de novedades guardadas en el perfil local', () => {
    // Correcta: El usuario debe activar las novedades con el correo de su cuenta
    it('Correcta: Valida el correo y guarda la preferencia del usuario autenticado', async () => {
        vi.stubGlobal('alert', vi.fn())
        const { rerender } = render(<MemoryRouter><Footer /></MemoryRouter>)
        expect(screen.queryByRole('link', { name: 'Consultar sucursales' })).not.toBeInTheDocument()
        expect(screen.queryByRole('link', { name: 'Ofertas' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Rastrear pedido' })).toHaveAttribute('href', '/rastreo')
        fireEvent.click(screen.getByRole('button', { name: 'Suscríbete' }))
        expect(screen.getByRole('alert')).toHaveTextContent('Ingresa tu correo')
        expect(screen.getByRole('textbox', { name: 'Correo para recibir ofertas' })).toHaveAttribute('aria-invalid', 'true')
        const formulario = screen.getByRole('button', { name: 'Suscríbete' }).closest('form')
        expect(formulario.querySelector('input[type="email"]')).toHaveAttribute('type', 'email')
        expect(formulario.querySelector(':scope > [role="alert"]')).toBeInTheDocument()
        expect(formulario.querySelector(':scope > button')).toHaveAttribute('type', 'submit')
        fireEvent.change(screen.getByRole('textbox', { name: 'Correo para recibir ofertas' }), {
            target: { value: 'elena@' }
        })
        expect(screen.getByRole('alert')).toHaveTextContent('Completa el dominio después de @.')
        expect(screen.getByText(/Completa con @duoc.cl/)).toBeInTheDocument()
        fireEvent.change(screen.getByRole('textbox', { name: 'Correo para recibir ofertas' }), { target: { value: 'elena@otro.cl' } })
        expect(screen.getByRole('alert')).toHaveTextContent('Use un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.')
        fireEvent.change(screen.getByRole('textbox', { name: 'Correo para recibir ofertas' }), { target: { value: 'elena.rojas@gmail.com' } })
        fireEvent.click(screen.getByRole('button', { name: 'Suscríbete' }))
        expect(screen.getByRole('alert')).toHaveTextContent('Inicia sesión')
        expect(sesion.actualizarPerfil).not.toHaveBeenCalled()
        sesion.usuarioActual = { correo: 'elena.rojas@gmail.com' }
        sesion.actualizarPerfil.mockResolvedValue({ exito: true })
        rerender(<MemoryRouter><Footer /></MemoryRouter>)
        fireEvent.click(screen.getByRole('button', { name: 'Suscríbete' }))
        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('futura actualización'))
        expect(window.alert).not.toHaveBeenCalled()
        expect(screen.getByRole('textbox', { name: 'Correo para recibir ofertas' })).toHaveAttribute('aria-invalid', 'false')
        expect(sesion.actualizarPerfil).toHaveBeenCalledWith({ novedades: true })

        // Un correo incompleto debe recuperar el aviso de validación al editarlo
        const campoCorreo = screen.getByRole('textbox', { name: 'Correo para recibir ofertas' })
        fireEvent.change(campoCorreo, { target: { value: 'sin-formato' } })
        fireEvent.click(screen.getByRole('button', { name: 'Suscríbete' }))
        expect(screen.getByRole('alert')).toBeInTheDocument()
        fireEvent.change(campoCorreo, { target: { value: 'paula.fuentes@gmail.com' } })
        fireEvent.click(screen.getByRole('button', { name: 'Suscríbete' }))
        expect(window.alert).not.toHaveBeenCalled()
        expect(sesion.actualizarPerfil).toHaveBeenCalledTimes(1)

        // El cambio de ruta no debe conservar el aviso del formulario anterior
        fireEvent.change(campoCorreo, { target: { value: 'correo-invalido' } })
        expect(screen.getByRole('alert')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('link', { name: 'Historia' }))
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
        expect(campoCorreo).toHaveValue('')
        // Los eventos fuera del formulario cierran el aviso sin borrar el dato ingresado.
        const formularioExtra = document.createElement('form')
        const campoExtra = document.createElement('input')
        formularioExtra.appendChild(campoExtra)
        document.body.appendChild(formularioExtra)
        const cierre = renderHook(() => useCerrarAvisosFuera())
        fireEvent.pointerDown(document.body)
        expect(formularioExtra).toHaveClass('avisos-validacion-ocultos')
        fireEvent.input(campoExtra, { target: { value: 'revisado' } })
        expect(formularioExtra).not.toHaveClass('avisos-validacion-ocultos')
        fireEvent.pointerDown(campoExtra)
        expect(formularioExtra).not.toHaveClass('avisos-validacion-ocultos')
        fireEvent.change(campoExtra, { target: { value: 'valor' } })
        expect(formularioExtra).not.toHaveClass('avisos-validacion-ocultos')
        cierre.unmount()
        formularioExtra.remove()
    })

    // Incorrecta: El error debe seguir anunciado tras salir del campo, sin perder su asociación accesible
    // Prueba corregida: Informar los errores de forma accesible y asociarlos con el control que los produjo
    it('Incorrecta: Conserva una descripción accesible del error mientras exista correo inválido', () => {
        render(<MemoryRouter><Footer /></MemoryRouter>)
        const correo = screen.getByRole('textbox', { name: 'Correo para recibir ofertas' })
        fireEvent.change(correo, { target: { value: 'correo-invalido' } })
        fireEvent.blur(correo)
        expect(document.getElementById('aviso-suscripcion')).toBeInTheDocument()
    })
})
