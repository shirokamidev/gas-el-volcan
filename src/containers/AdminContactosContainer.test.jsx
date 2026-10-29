import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminContactosContainer from './AdminContactosContainer'
import { listarContactos, detalleContacto, responderContacto } from '../services/contactosLocales'

vi.mock('../services/contactosLocales', () => ({
    listarContactos: vi.fn(),
    detalleContacto: vi.fn(),
    responderContacto: vi.fn()
}))

vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({ titulo, children }) => <main><h1>{titulo}</h1>{children}</main>
}))

const contacto = {
    id: 1,
    nombre: 'Ana Soto',
    correo: 'ana@example.com',
    asunto: 'consulta',
    fecha: '2026-11-26T15:00:00',
    mensaje: 'Necesito información sobre el despacho.',
    estado: 'Pendiente'
}

describe('Bandeja de contacto administrativa', () => {
    // Comprueba que el mensaje se responda utilizando el servicio local.
    it('Registra una respuesta y actualiza el estado del mensaje', async () => {
        listarContactos.mockResolvedValue([contacto])
        detalleContacto.mockResolvedValue(contacto)
        responderContacto.mockResolvedValue({ ...contacto, estado: 'Respondido', respuesta: 'Podemos ayudarte.', fechaRespuesta: contacto.fecha })
        const user = userEvent.setup()
        render(<AdminContactosContainer />)
        await user.click(await screen.findByRole('button', { name: 'Detalle' }))
        await user.type(await screen.findByLabelText('Respuesta al remitente'), 'Podemos ayudarte.')
        await user.click(screen.getByRole('button', { name: 'Guardar respuesta' }))
        expect(await screen.findByText('Podemos ayudarte.')).toBeInTheDocument()
        expect(responderContacto).toHaveBeenCalledWith(1, 'Podemos ayudarte.')
        expect(screen.queryByRole('button', { name: 'Guardar respuesta' })).not.toBeInTheDocument()
    })
})
