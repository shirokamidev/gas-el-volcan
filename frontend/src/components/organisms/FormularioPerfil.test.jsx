import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import FormularioPerfil from './FormularioPerfil'

const usuario = { nombre: 'María', apellidoPaterno: 'Soto', apellidoMaterno: '', rut: '123456785', correo: 'maria.soto@gmail.com', telefono: '912345678' }

describe('Edición de información personal', () => {
    // Correcta: El perfil de cliente no puede modificar las claves de identidad administradas
    it('Correcta: Bloquea correo y RUT al guardar los cambios de un cliente', async () => {
        const guardar = vi.fn(() => ({ mensaje: 'Datos guardados.' }))
        render(<MemoryRouter><FormularioPerfil usuario={usuario} alGuardar={guardar} /></MemoryRouter>)
        expect(screen.getByLabelText(/RUT/i)).toBeDisabled()
        expect(screen.getByLabelText(/Correo electrónico/i)).toBeDisabled()
        await userEvent.clear(screen.getByLabelText(/Nombre/i))
        await userEvent.type(screen.getByLabelText(/Nombre/i), 'María Elena')
        await userEvent.clear(screen.getByLabelText(/Teléfono/i))
        await userEvent.type(screen.getByLabelText(/Teléfono/i), '987654321')
        await userEvent.click(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }))
        expect(guardar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'María Elena', telefono: '987654321' }))

        // Administración valida también el correo antes de guardar el perfil
        cleanup()
        const guardarAdmin = vi.fn(() => ({ mensaje: 'Datos guardados.' }))
        render(<MemoryRouter><FormularioPerfil usuario={usuario} alGuardar={guardarAdmin} administrativo /></MemoryRouter>)
        expect(screen.getByLabelText(/Correo electrónico/i)).toBeEnabled()
        await userEvent.clear(screen.getByLabelText(/Correo electrónico/i))
        await userEvent.type(screen.getByLabelText(/Correo electrónico/i), 'correo-invalido')
        await userEvent.click(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }))
        expect(guardarAdmin).not.toHaveBeenCalled()
        expect(screen.getByText('Revisa los campos marcados antes de enviar.')).toBeInTheDocument()

        // Corregir el correo permite guardar sin modificar el RUT de la cuenta
        await userEvent.clear(screen.getByLabelText(/Correo electrónico/i))
        await userEvent.type(screen.getByLabelText(/Correo electrónico/i), 'administracion@gmail.com')
        await userEvent.click(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }))
        expect(guardarAdmin).toHaveBeenCalledWith(expect.objectContaining({
            correo: 'administracion@gmail.com',
            rut: usuario.rut
        }))
        expect(screen.getByText('Datos guardados.')).toBeInTheDocument()
    })

    // Incorrecta: Los caracteres invisibles no deben considerarse un nombre administrativo válido
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: Rechaza un perfil administrativo cuyo nombre solo tiene caracteres invisibles', async () => {
        const guardar = vi.fn(() => ({ mensaje: 'Datos guardados.' }))
        render(<MemoryRouter><FormularioPerfil usuario={{ ...usuario, nombre: '\u200B' }} alGuardar={guardar} administrativo /></MemoryRouter>)
        await userEvent.click(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }))
        expect(guardar).not.toHaveBeenCalled()
    })
    // Correcta: La fotografía se elimina del perfil al guardar los cambios
    it('Correcta: Permite quitar la fotografía y guardar el perfil sin imagen', async () => {
        const guardar = vi.fn(() => ({ exito: true, mensaje: 'Datos guardados.' }))
        render(<MemoryRouter><FormularioPerfil usuario={{ ...usuario, imagenUsuario: '/images/perfiles/rocio.jpg' }} alGuardar={guardar} /></MemoryRouter>)
        expect(screen.getByAltText('Vista previa de la fotografía de perfil')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'QUITAR FOTOGRAFÍA' }))
        expect(screen.queryByAltText('Vista previa de la fotografía de perfil')).not.toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'QUITAR FOTOGRAFÍA' })).not.toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }))
        expect(guardar).toHaveBeenCalledWith(expect.objectContaining({ imagenUsuario: '' }))
    })
})
