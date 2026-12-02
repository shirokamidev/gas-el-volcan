import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import FormularioCupon from './FormularioCupon'

function mostrar(mensajeCupon) {
    return render(
        <FormularioCupon
            cupon="INVALIDO"
            setCupon={vi.fn()}
            mensajeCupon={mensajeCupon}
            descuento={0}
            aplicarCupon={vi.fn(evento => evento.preventDefault())}
        />
    )
}

describe('Accesibilidad de cupones', () => {
    // Correcta: Un mensaje de cupón incorrecto debe anunciarse mediante una región de estado
    it('Correcta: Anuncia el rechazo del cupón sin ocultar el formulario', () => {
        mostrar('Cupón inválido.')
        expect(screen.getByRole('status')).toHaveTextContent('Cupón inválido.')
        expect(screen.getByRole('textbox', { name: 'Cupón de descuento' })).toHaveAttribute('aria-invalid', 'true')
    })

    // Incorrecta: El error debe poder consultarse desde el input sin navegar por toda la página
    // Prueba corregida: Informar los errores de forma accesible y asociarlos con el control que los produjo
    it('Incorrecta: Relaciona el campo de cupón con el error anunciado a lectores de pantalla', () => {
        mostrar('Cupón inválido.')
        const campo = screen.getByRole('textbox', { name: 'Cupón de descuento' })
        const mensaje = screen.getByRole('status')
        expect(mensaje.id).not.toBe('')
        expect(campo.getAttribute('aria-describedby')).toContain(mensaje.id)
    })
})
