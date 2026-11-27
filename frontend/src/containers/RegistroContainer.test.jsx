import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RegistroContainer from './RegistroContainer'

const datos = vi.hoisted(() => ({ registrar: vi.fn(() => ({ exito: true })) }))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        registrar: datos.registrar
    })
}))
vi.mock('../components/organisms/RegistroContenido', () => ({ default: propiedades => <section>
    <output data-testid="campos">{JSON.stringify(propiedades.datos)}</output>
    <output data-testid="errores">{JSON.stringify(propiedades.errores)}</output>
    <output data-testid="comunas">{JSON.stringify(propiedades.comunasDisponibles)}</output>
    <output data-testid="mensaje">{propiedades.mensajeRegistro}</output>
    <button onClick={() => propiedades.actualizarCampo('regionRegistro', 'Región de Ñuble')}>Elegir región</button>
    <button onClick={() => propiedades.actualizarCampo('comunaRegistro', 'Chillán')}>Elegir comuna</button>
    <button onClick={() => propiedades.actualizarCampo('comunaRegistro', 'Concepción')}>Comuna de otra región</button>
    <button onClick={() => propiedades.actualizarCampo('regionRegistro', 'Región del Biobío')}>Cambiar región</button>
    <button onClick={() => {
        propiedades.actualizarCampo('rutRegistro', '123456785')
        propiedades.actualizarCampo('nombreRegistro', 'María')
        propiedades.actualizarCampo('apellidoPaternoRegistro', 'Soto')
        propiedades.actualizarCampo('correoRegistro', 'maria.soto@gmail.com')
        propiedades.actualizarCampo('correoConfirmRegistro', 'maria.soto@gmail.com')
        propiedades.actualizarCampo('passwordRegistro', 'clave123')
        propiedades.actualizarCampo('passwordConfirmRegistro', 'clave123')
        propiedades.actualizarCampo('regionRegistro', 'Región de Ñuble')
        propiedades.actualizarCampo('comunaRegistro', 'Chillán')
        propiedades.actualizarCampo('calleRegistro', 'Las Flores 200')
        propiedades.actualizarCampo('terminosRegistro', true)
    }}>Completar formulario válido</button>
    <button onClick={propiedades.handleRegistro}>Registrar usuario</button>
</section> }))

describe('Registro de cuentas y coherencia entre región y comuna', () => {
    // Correcta: Cambiar de región siempre debe limpiar una comuna perteneciente a la región anterior
    it('Correcta: Evita conservar una comuna anterior y no registra formularios incompletos', () => {
        datos.registrar.mockClear()
        render(<MemoryRouter><RegistroContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Elegir región'))
        fireEvent.click(screen.getByText('Elegir comuna'))
        expect(JSON.parse(screen.getByTestId('campos').textContent).comunaRegistro).toBe('Chillán')
        fireEvent.click(screen.getByText('Cambiar región'))
        expect(JSON.parse(screen.getByTestId('campos').textContent).comunaRegistro).toBe('')
        fireEvent.click(screen.getByText('Registrar usuario'))
        expect(datos.registrar).not.toHaveBeenCalled()

        // Completar todos los campos permite comprobar el rechazo y la aprobación del registro
        datos.registrar.mockReturnValueOnce({ exito: false, mensaje: 'La cuenta ya existe.' })
        datos.registrar.mockReturnValue({ exito: true })
        fireEvent.click(screen.getByText('Completar formulario válido'))
        fireEvent.click(screen.getByText('Registrar usuario'))
        expect(datos.registrar).toHaveBeenCalledTimes(1)
        expect(screen.getByTestId('mensaje')).toHaveTextContent('La cuenta ya existe.')
        fireEvent.click(screen.getByText('Registrar usuario'))
        expect(datos.registrar).toHaveBeenCalledTimes(2)
        datos.registrar.mockReset()
        datos.registrar.mockReturnValue({ exito: true })
    })

    // Incorrecta: La validación en vivo debe detectar una comuna incompatible con la región elegida
    // Prueba corregida: Se valida la comuna al modificar la selección.
    it('Incorrecta: Detecta al instante una comuna que pertenece a otra región', () => {
        render(<MemoryRouter><RegistroContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Elegir región'))
        fireEvent.click(screen.getByText('Comuna de otra región'))
        expect(JSON.parse(screen.getByTestId('errores').textContent).comunaRegistro).toBeTruthy()
    })
})
