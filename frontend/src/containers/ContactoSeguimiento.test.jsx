import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ContactoContainer from './ContactoContainer'
import { consultarContacto } from '../services/contactosLocales'

vi.mock('../services/contactosLocales', () => ({
    crearContacto: vi.fn(),
    consultarContacto: vi.fn()
}))

describe('Seguimiento privado de contacto', () => {
    // Correcta: El remitente consulta la respuesta sin iniciar sesión
    it('Correcta: Consulta el mensaje con el código recibido', async () => {
        consultarContacto.mockResolvedValue({
            estado: 'Respondido',
            mensaje: 'Consulta sobre despacho.',
            respuesta: 'Podemos ayudarte.'
        })
        const user = userEvent.setup()
        render(<MemoryRouter><ContactoContainer /></MemoryRouter>)
        await user.type(screen.getByLabelText('Código privado'), '7K9M2X4R8T6D3F5H2Q9W')
        await user.click(screen.getByRole('button', { name: 'CONSULTAR RESPUESTA' }))
        expect(await screen.findByText('Podemos ayudarte.', { exact: false })).toBeInTheDocument()
        expect(consultarContacto).toHaveBeenCalledWith('7K9M2X4R8T6D3F5H2Q9W')
    })
    // Incorrecta: Un código vacío o incompleto no debe enviarse al servicio local
    // Prueba corregida: Mostrar los errores junto al campo y validar antes de consultar
    it('Incorrecta: Rechaza el código vacío e incompleto', async () => {
        consultarContacto.mockClear()
        const user = userEvent.setup()
        render(<MemoryRouter><ContactoContainer /></MemoryRouter>)
        const campoCodigo = screen.getByLabelText('Código privado')
        await user.click(screen.getByRole('button', { name: 'CONSULTAR RESPUESTA' }))
        expect(campoCodigo).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByText('El código privado es obligatorio.')).toBeInTheDocument()
        expect(screen.getByText('Revise los campos marcados antes de continuar.')).toBeInTheDocument()
        await user.type(campoCodigo, '123')
        await user.click(screen.getByRole('button', { name: 'CONSULTAR RESPUESTA' }))
        expect(screen.getByText('Ingresa el código privado completo y válido.')).toBeInTheDocument()
        expect(consultarContacto).not.toHaveBeenCalled()
    })
})
