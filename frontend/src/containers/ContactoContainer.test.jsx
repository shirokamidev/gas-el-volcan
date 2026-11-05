import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ContactoContainer from './ContactoContainer'

vi.mock('../services/contactosLocales', () => ({
    crearContacto: vi.fn().mockResolvedValue({ codigo: '7K9M2X4R8T6D3F5H2Q9W' }),
    consultarContacto: vi.fn()
}))

// La presentación se sustituye para comprobar los datos enviados por el contenedor
vi.mock('../components/organisms/ContactoContenido', () => ({ default: ({ campos, estadoEnvio, manejarCambio, manejarEnvio, mostrarError, marcarVisitado }) => <form onSubmit={manejarEnvio}>
    <input aria-label="Nombre de contacto" name="nombre" value={campos.nombre} onChange={manejarCambio} />
    <input aria-label="Correo de contacto" name="correo" value={campos.correo} onChange={manejarCambio} />
    <input aria-label="Teléfono de contacto" name="telefono" value={campos.telefono} onChange={manejarCambio} />
    <input aria-label="Asunto de contacto" name="asunto" value={campos.asunto} onChange={manejarCambio} />
    <input aria-label="Mensaje de contacto" name="mensaje" value={campos.mensaje} onChange={manejarCambio} onBlur={marcarVisitado} />
    <button type="submit">Enviar consulta</button>
    <p role="status">{estadoEnvio}</p>
    <p>{mostrarError('mensaje')}</p>
    <p>{mostrarError('telefono')}</p>
</form> }))

async function llenar(user, mensaje) {
    await user.type(screen.getByRole('textbox', { name: 'Nombre de contacto' }), 'Ana Soto')
    await user.type(screen.getByRole('textbox', { name: 'Correo de contacto' }), 'ana.martinez@gmail.com')
    await user.type(screen.getByRole('textbox', { name: 'Teléfono de contacto' }), '912345678')
    await user.type(screen.getByRole('textbox', { name: 'Asunto de contacto' }), 'consulta')
    await user.type(screen.getByRole('textbox', { name: 'Mensaje de contacto' }), mensaje)
    await user.click(screen.getByRole('button', { name: 'Enviar consulta' }))
}

describe('Validación y privacidad del contacto', () => {
    // Correcta: No se acepta un mensaje vacío y se conserva el formulario para corregirlo
    it('Correcta: Detecta campos faltantes sin simular almacenamiento de mensajes', async () => {
        render(<MemoryRouter><ContactoContainer /></MemoryRouter>)
        await userEvent.click(screen.getByRole('button', { name: 'Enviar consulta' }))
        expect(screen.getByRole('status')).toHaveTextContent('error')
        expect(screen.getByText('El mensaje es obligatorio.')).toBeInTheDocument()
        expect(screen.getByText('El teléfono es obligatorio.')).toBeInTheDocument()

        // Los avisos desaparecen al salir del campo y permiten continuar la corrección
        const campoMensaje = screen.getByRole('textbox', { name: 'Mensaje de contacto' })
        await userEvent.click(campoMensaje)
        await userEvent.tab()
        expect(screen.queryByText('El mensaje es obligatorio.')).not.toBeInTheDocument()
        expect(screen.getByRole('textbox', { name: 'Mensaje de contacto' })).toHaveValue('')

        // El mismo formulario acepta una consulta completa y limpia sus campos
        await llenar(userEvent, 'Necesito información sobre el despacho a mi domicilio.')
        expect(screen.getByRole('status')).toHaveTextContent('exito')
        expect(screen.getByRole('textbox', { name: 'Mensaje de contacto' })).toHaveValue('')
        expect(screen.getByRole('textbox', { name: 'Correo de contacto' })).toHaveValue('')
    })

    // Incorrecta: Un texto formado por símbolos de ancho cero no equivale a una consulta real
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: Rechaza un mensaje invisible aunque su longitud sea mayor que cero', async () => {
        render(<MemoryRouter><ContactoContainer /></MemoryRouter>)
        await llenar(userEvent, '\u200B')
        expect(screen.getByRole('status')).toHaveTextContent('error')
    })
})
