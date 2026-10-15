import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Boton from './Boton'

describe('Boton', () => {
    // Correcta: El botón ejecuta una acción ordinaria y no envía un formulario accidentalmente
    it('Correcta: Ejecuta una acción sin enviar el formulario que lo contiene', async () => {
        const accion = vi.fn()
        const enviarFormulario = vi.fn(evento => evento.preventDefault())

        render(
            <form onSubmit={enviarFormulario}>
                <Boton onClick={accion}>CONSULTAR DISPONIBILIDAD</Boton>
            </form>
        )

        await userEvent.click(screen.getByRole('button', {
            name: 'CONSULTAR DISPONIBILIDAD'
        }))

        expect(accion).toHaveBeenCalledTimes(1)
        expect(enviarFormulario).not.toHaveBeenCalled()
    })

    // Incorrecta: Anunciar un botón como inactivo debe impedir activar su operación
    // Prueba corregida: Cuando se admita aria-disabled, bloquear el evento de activación o usar disabled nativo
    it('Incorrecta: Respeta el bloqueo de una acción marcada como no disponible para tecnología de asistencia', async () => {
        const confirmar = vi.fn()

        render(
            <Boton aria-disabled="true" onClick={confirmar}>
                CONFIRMAR PEDIDO
            </Boton>
        )

        const boton = screen.getByRole('button', { name: 'CONFIRMAR PEDIDO' })
        expect(boton).toHaveAttribute('aria-disabled', 'true')

        await userEvent.click(boton)
        expect(confirmar).not.toHaveBeenCalled()
    })
})
