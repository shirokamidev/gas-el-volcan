import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ContactoContenido from './ContactoContenido'

const datos = { nombre: 'Elena Rojas', correo: 'elena.rojas@gmail.com', telefono: '912345678', asunto: 'consulta', mensaje: 'Necesito información de despacho.' }
const acciones = { manejarCambio: vi.fn(), marcarVisitado: vi.fn(), manejarEnvio: vi.fn(evento => evento.preventDefault()) }
describe('Contacto, datos obligatorios y comunicación de errores', () => {
    // Correcta: El contacto exige el teléfono y permite consultar sin autenticarse
    it('Correcta: Presenta el formulario completo y envía una consulta con teléfono completo', () => {
        const { rerender } = render(<MemoryRouter><ContactoContenido campos={datos} estadoEnvio="" mostrarError={() => ''} {...acciones} /></MemoryRouter>)
        expect(screen.getByLabelText(/Teléfono/)).toHaveValue('912345678')
        expect(screen.getByLabelText(/Teléfono/)).toHaveAttribute('aria-required', 'true')
        fireEvent.click(screen.getByRole('button', { name: /ENVIAR MENSAJE/i }))
        expect(acciones.manejarEnvio).toHaveBeenCalled()
        fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
            target: { value: 'consulta@duoc.cl' }
        })
        expect(acciones.manejarCambio).toHaveBeenCalled()
        fireEvent.blur(screen.getByLabelText(/Correo Electrónico/i))
        expect(acciones.marcarVisitado).toHaveBeenCalled()

        // El campo marca el error junto al texto explicativo
        function mostrarError(campo) {
            if (campo === 'nombre') return 'El nombre no puede contener números.'
            return ''
        }
        rerender(<MemoryRouter><ContactoContenido campos={{ ...datos, nombre: 'Elena 123' }} estadoEnvio="" mostrarError={mostrarError} {...acciones} /></MemoryRouter>)
        expect(screen.getByLabelText(/Nombre Completo/i)).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByText('El nombre no puede contener números.')).toBeInTheDocument()
        function mostrarErrorMensaje(campo) {
            if (campo === 'mensaje') return 'El mensaje es obligatorio.'
            return ''
        }
        rerender(
            <MemoryRouter>
                <ContactoContenido
                    campos={{ ...datos, mensaje: '' }}
                    estadoEnvio=""
                    mostrarError={mostrarErrorMensaje}
                    {...acciones}
                />
            </MemoryRouter>
        )
        expect(screen.getByLabelText(/Mensaje/)).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByText('El mensaje es obligatorio.')).toBeInTheDocument()
    })

    // Incorrecta: Un error de correo debe quedar identificado por el propio control de entrada
    // Prueba corregida: Informar los errores de forma accesible y asociarlos con el control que los produjo
    it('Incorrecta: Vincula el texto del error al correo para lectores de pantalla', () => {
        function obtenerError(campo) {
            if (campo === 'correo') {
                return 'Correo inválido.'
            }

            return ''
        }

        render(
            <MemoryRouter>
                <ContactoContenido
                    campos={{ ...datos, correo: 'invalido' }}
                    estadoEnvio="error"
                    mostrarError={obtenerError}
                    {...acciones}
                />
            </MemoryRouter>
        )
        const correo = screen.getByLabelText(/Correo Electrónico/i)
        expect(correo).toHaveAttribute('aria-describedby', expect.stringContaining('correo'))
    })
})
