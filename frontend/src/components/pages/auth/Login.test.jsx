// Pruebas de la página completa a través de su contenedor real
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'

const datos = vi.hoisted(() => ({ iniciar: vi.fn(() => ({ exito: true, destino: '/', usuario: { rol: 'cliente' } })) }))
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: () => ({
        iniciarSesion: datos.iniciar
    })
}))
vi.mock('../../organisms/LoginContenido', () => ({ default: propiedades => <section>
    <output data-testid="mensaje">{propiedades.mensajeLogin}</output><output data-testid="recuperacion">{propiedades.mensajeRecuperacion}</output>
    <output data-testid="correo">{propiedades.correoLogin}</output>
    <button onClick={() => propiedades.actualizarCorreo('camila.torres@gmail.com')}>Escribir correo</button>
    <button onClick={() => propiedades.actualizarPassword('demo1234')}>Escribir contraseña</button>
    <button onClick={propiedades.handleLogin}>Iniciar sesión</button>
    <button onClick={propiedades.recuperarPassword}>Recuperar contraseña</button>
</section> }))

describe('Integración de página: Acceso a Sucursal Virtual y autenticación simulada', () => {
    beforeEach(() => datos.iniciar.mockClear())

    // Correcta: El acceso rechaza el formulario incompleto antes de consultar cuentas persistidas
    it('Correcta: Valida los datos y permite acceder con correo y clave correctos', () => {
        render(<MemoryRouter><Login /></MemoryRouter>)
        fireEvent.click(screen.getByText('Iniciar sesión'))
        expect(datos.iniciar).not.toHaveBeenCalled()
        expect(screen.getByTestId('mensaje')).toHaveTextContent('Revise los campos')
        fireEvent.click(screen.getByText('Escribir correo'))
        fireEvent.click(screen.getByText('Escribir contraseña'))
        fireEvent.click(screen.getByText('Iniciar sesión'))
        expect(datos.iniciar).toHaveBeenCalledWith('camila.torres@gmail.com', 'demo1234')
    })

    // Incorrecta: Una redirección de retorno nunca debe abrir administración a una cuenta de cliente
    // Prueba corregida: Comprobar que la sesión sea válida antes de recuperar información o conservar permisos
    it('Incorrecta: Ignora el destino administrativo heredado cuando inicia sesión un cliente', () => {
        render(<MemoryRouter initialEntries={[{ pathname: '/login', state: { destino: '/admin' } }]}><Routes><Route path="/login" element={<Login />} /><Route path="/admin" element={<p>Panel restringido</p>} /></Routes></MemoryRouter>)
        fireEvent.click(screen.getByText('Escribir correo'))
        fireEvent.click(screen.getByText('Escribir contraseña'))
        fireEvent.click(screen.getByText('Iniciar sesión'))
        expect(screen.queryByText('Panel restringido')).not.toBeInTheDocument()
    })
})
