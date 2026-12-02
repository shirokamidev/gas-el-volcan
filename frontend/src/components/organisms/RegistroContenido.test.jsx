import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RegistroContenido from './RegistroContenido'

const datos = {
    rutRegistro: '', nombreRegistro: '', apellidoPaternoRegistro: '', apellidoMaternoRegistro: '',
    correoRegistro: '', correoConfirmRegistro: '', passwordRegistro: '', passwordConfirmRegistro: '',
    telefonoRegistro: '', regionRegistro: '', comunaRegistro: '', calleRegistro: '', terminosRegistro: false
}
function mostrar(errores, datosFormulario = datos) {
    const acciones = { actualizarCampo: vi.fn(), validarCampo: vi.fn(), handleRegistro: vi.fn(evento => evento.preventDefault()) }
    render(<MemoryRouter>
        <RegistroContenido
            datos={datosFormulario}
            errores={errores}
            mensajeRegistro=""
            comunasDisponibles={[{ valor: 'Chillán', texto: 'Chillán' }]}
            regionesVolcan={[{ valor: 'Región de Ñuble', texto: 'Ñuble' }, { valor: 'Región del Biobío', texto: 'Biobío' }]}
            actualizarCampo={acciones.actualizarCampo}
            validarCampo={acciones.validarCampo}
            handleRegistro={acciones.handleRegistro}
        />
    </MemoryRouter>)
    return acciones
}

describe('Registro y lectura de errores', () => {
    // Correcta: Se comprueba el formulario completo desde la escritura hasta el envío
    it('Correcta: Valida RUT y conecta todos los campos necesarios para registrar una cuenta', () => {
        const acciones = mostrar({ rutRegistro: 'El RUT es obligatorio.' }, { ...datos, regionRegistro: 'Región de Ñuble' })
        expect(screen.getByLabelText(/RUT/)).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByText('El RUT es obligatorio.')).toBeInTheDocument()
        fireEvent.change(screen.getByLabelText(/RUT/), { target: { value: '19011022K' } })
        fireEvent.blur(screen.getByLabelText(/RUT/))
        fireEvent.change(screen.getByLabelText(/^Nombre/), { target: { value: 'Elena' } })
        fireEvent.change(screen.getByLabelText(/Apellido Paterno/), { target: { value: 'Rojas' } })
        fireEvent.change(screen.getByLabelText(/Correo Electrónico/), { target: { value: 'elena.rojas@gmail.com' } })
        fireEvent.change(screen.getByLabelText(/Teléfono \(Opcional\)/), { target: { value: '912345678' } })
        fireEvent.change(screen.getByLabelText(/^Región/), { target: { value: 'Región del Biobío' } })
        fireEvent.change(screen.getByLabelText(/^Comuna/), { target: { value: 'Chillán' } })
        fireEvent.change(screen.getByLabelText(/Calle y Número/), { target: { value: 'Las Flores 100' } })
        fireEvent.click(screen.getByRole('checkbox'))
        fireEvent.click(screen.getByRole('button', { name: 'Continuar' }))
        expect(acciones.actualizarCampo).toHaveBeenCalledWith('rutRegistro', '19011022K')
        expect(acciones.actualizarCampo).toHaveBeenCalledWith('regionRegistro', 'Región del Biobío')
        expect(acciones.actualizarCampo).toHaveBeenCalledWith('terminosRegistro', true)
        expect(acciones.validarCampo).toHaveBeenCalledWith('rutRegistro')
        expect(acciones.handleRegistro).toHaveBeenCalledTimes(1)
    })

    // El lector de pantalla debe disponer de la explicación real del error
    // Incorrecta: No imponemos un identificador de HTML ni una implementación concreta
    // Prueba corregida: Asociar cada mensaje de validación al campo correspondiente mediante una descripción accesible
    it('Incorrecta: Expone el error del RUT como descripción accesible de su campo', () => {
        mostrar({ rutRegistro: 'El RUT es obligatorio.' })
        const rut = screen.getByLabelText(/RUT/)
        expect(rut).toHaveAccessibleDescription('El RUT es obligatorio.')
    })
})
