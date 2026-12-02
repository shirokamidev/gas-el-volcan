import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import FormularioSeguridad from './FormularioSeguridad'

function mostrar() {
    const cambiar = vi.fn(() => ({ exito: true, mensaje: 'Contraseña actualizada.' }))
    render(<MemoryRouter><FormularioSeguridad onCambiar={cambiar} onEliminar={vi.fn()} /></MemoryRouter>)
    return cambiar
}

describe('Cambio de contraseña en la cuenta', () => {
    // Correcta: Una confirmación diferente no puede llegar a la operación de persistencia
    it('Correcta: Detiene un cambio cuando las contraseñas nuevas no coinciden', async () => {
        const cambiar = mostrar()
        await userEvent.type(screen.getByLabelText(/Contraseña actual/i), 'actual123')
        await userEvent.type(screen.getByLabelText(/^Nueva contraseña/i), 'nueva123')
        await userEvent.type(screen.getByLabelText(/Confirmar nueva contraseña/i), 'distinta')
        await userEvent.click(screen.getByRole('button', { name: 'ACTUALIZAR CONTRASEÑA' }))
        expect(cambiar).not.toHaveBeenCalled()
        expect(screen.getByText('Las contraseñas nuevas no coinciden.')).toBeInTheDocument()

        // Una corrección del formulario permite guardar cuando ambas claves coinciden
        await userEvent.clear(screen.getByLabelText(/Confirmar nueva contraseña/i))
        await userEvent.type(screen.getByLabelText(/Confirmar nueva contraseña/i), 'nueva123')
        await userEvent.click(screen.getByRole('button', { name: 'ACTUALIZAR CONTRASEÑA' }))
        expect(cambiar).toHaveBeenCalledWith('actual123', 'nueva123')
        expect(screen.getByText('Contraseña actualizada.')).toBeInTheDocument()

        // La eliminación distingue contraseña vacía, cancelación y rechazo del servicio
        cleanup()
        const eliminar = vi.fn(() => ({
            exito: false,
            mensaje: 'La contraseña es incorrecta.'
        }))
        render(
            <MemoryRouter>
                <FormularioSeguridad
                    onCambiar={vi.fn()}
                    onEliminar={eliminar}
                    permitirEliminar
                />
            </MemoryRouter>
        )
        await userEvent.click(screen.getByRole('button', { name: 'ELIMINAR CUENTA' }))
        expect(eliminar).not.toHaveBeenCalled()
        expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument()
        await userEvent.type(screen.getByLabelText(/Contraseña para confirmar/i), 'incorrecta')
        const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false)
        await userEvent.click(screen.getByRole('button', { name: 'ELIMINAR CUENTA' }))
        expect(eliminar).not.toHaveBeenCalled()
        confirmar.mockReturnValue(true)
        await userEvent.click(screen.getByRole('button', { name: 'ELIMINAR CUENTA' }))
        expect(eliminar).toHaveBeenCalledWith('incorrecta')
        expect(screen.getByText('La contraseña es incorrecta.')).toBeInTheDocument()
        confirmar.mockRestore()
    })

    // Incorrecta: La misma longitud mínima del ingreso debe respetarse al cambiar la clave
    // Prueba corregida: Validar la longitud y el estado de la contraseña antes de guardar o reutilizar el formulario
    it('Incorrecta: Evita guardar una contraseña nueva demasiado corta', async () => {
        const cambiar = mostrar()
        await userEvent.type(screen.getByLabelText(/Contraseña actual/i), 'actual123')
        await userEvent.type(screen.getByLabelText(/^Nueva contraseña/i), 'a')
        await userEvent.type(screen.getByLabelText(/Confirmar nueva contraseña/i), 'a')
        await userEvent.click(screen.getByRole('button', { name: 'ACTUALIZAR CONTRASEÑA' }))
        expect(cambiar).not.toHaveBeenCalled()
    })
})
