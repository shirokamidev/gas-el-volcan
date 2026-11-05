import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import CampoAdmin from './CampoAdmin'
describe('CampoAdmin', () => {
    // Correcta: El error debe quedar asociado al campo que necesita corrección
    it('Correcta: Asocia el mensaje de error al campo administrativo', () => {
        render(<CampoAdmin etiqueta="Código" nombre="codigo" valor="" cambiar={vi.fn()} error="El código es obligatorio." />)
        const campo = screen.getByRole('textbox', {
            name: /Código/
        })
        expect(campo).toHaveAttribute('aria-describedby', `${campo.id}-error`)
        expect(screen.getByRole('alert')).toHaveTextContent('El código es obligatorio.')
    })

    // Incorrecta: Dos formularios simultáneos pueden usar el mismo nombre interno de campo
    // Prueba corregida: Permitir identificadores propios para que cada etiqueta apunte a su control
    it('Incorrecta: Mantiene identificadores únicos al mostrar dos formularios administrativos', () => {
        render(
            <>
                <form aria-label="Formulario de alta">
                    <CampoAdmin etiqueta="Código nuevo" nombre="codigo" valor="CL001" cambiar={vi.fn()} />
                </form>
                <form aria-label="Formulario de edición">
                    <CampoAdmin etiqueta="Código existente" nombre="codigo" valor="CL002" cambiar={vi.fn()} />
                </form>
            </>
        )
        const campos = screen.getAllByRole('textbox')
        const identificadores = campos.map(campo => campo.id)
        expect(new Set(identificadores).size).toBe(2)
        expect(screen.getByLabelText(/Código nuevo/)).toBe(campos[0])
        expect(screen.getByLabelText(/Código existente/)).toBe(campos[1])
        const alta = screen.getByRole('form', { name: 'Formulario de alta' })
        const edicion = screen.getByRole('form', { name: 'Formulario de edición' })
        expect(within(alta).getByRole('textbox')).toHaveValue('CL001')
        expect(within(edicion).getByRole('textbox')).toHaveValue('CL002')
    })
})
