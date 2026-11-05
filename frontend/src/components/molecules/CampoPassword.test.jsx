import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CampoPassword from './CampoPassword'
describe('CampoPassword', () => {
    // Correcta: El control debe alternar entre mostrar y ocultar la contraseña
    it('Correcta: Permite revelar y volver a ocultar una contraseña', async () => {
        render(<CampoPassword id="clave" valor="secreto" onChange={vi.fn()} />)
        const entrada = screen.getByDisplayValue('secreto')
        expect(entrada).toHaveAttribute('type', 'password')
        await userEvent.click(screen.getByRole('button', {
            name: 'Mostrar contraseña'
        }))
        expect(entrada).toHaveAttribute('type', 'text')
        await userEvent.click(screen.getByRole('button', { name: 'Ocultar contraseña' }))
        expect(entrada).toHaveAttribute('type', 'password')
    })

    // Incorrecta: Un toggle activado para una cuenta no puede revelar otra contraseña por accidente
    // Prueba corregida: Restablecer mostrarPassword al cambiar el identificador de la contraseña
    it('Incorrecta: Vuelve a ocultar el secreto al reutilizar el campo para otra cuenta', async () => {
        const { rerender } = render(<CampoPassword id="clave-uno" valor="claveInicial" onChange={vi.fn()} />)
        await userEvent.click(screen.getByRole('button', { name: 'Mostrar contraseña' }))
        rerender(<CampoPassword id="clave-dos" valor="claveNueva" onChange={vi.fn()} />)
        expect(screen.getByDisplayValue('claveNueva')).toHaveAttribute('type', 'password')
    })
})
