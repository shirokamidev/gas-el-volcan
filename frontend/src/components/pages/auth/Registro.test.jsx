// Pruebas de la página completa a través de su contenedor real
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Registro from './Registro'

const datos = vi.hoisted(() => ({ registrar: vi.fn(() => ({ exito: true })) }))
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: () => ({
        registrar: datos.registrar
    })
}))
vi.mock('../../organisms/RegistroContenido', () => ({ default: propiedades => <section>
    <output data-testid="campos">{JSON.stringify(propiedades.datos)}</output>
    <output data-testid="errores">{JSON.stringify(propiedades.errores)}</output>
    <output data-testid="comunas">{JSON.stringify(propiedades.comunasDisponibles)}</output>
    <output data-testid="mensaje">{propiedades.mensajeRegistro}</output>
    <button onClick={() => propiedades.actualizarCampo('regionRegistro', 'Región de Ñuble')}>Elegir región</button>
    <button onClick={() => propiedades.actualizarCampo('comunaRegistro', 'Chillán')}>Elegir comuna</button>
    <button onClick={() => propiedades.actualizarCampo('comunaRegistro', 'Concepción')}>Comuna de otra región</button>
    <button onClick={() => propiedades.actualizarCampo('regionRegistro', 'Región del Biobío')}>Cambiar región</button>
    <button onClick={propiedades.handleRegistro}>Registrar usuario</button>
</section> }))

describe('Integración de página: Registro de cuentas y coherencia entre región y comuna', () => {
    // Correcta: Cambiar de región siempre debe limpiar una comuna perteneciente a la región anterior
    it('Correcta: Evita conservar una comuna anterior y no registra formularios incompletos', () => {
        datos.registrar.mockClear()
        render(<MemoryRouter><Registro /></MemoryRouter>)
        fireEvent.click(screen.getByText('Elegir región'))
        fireEvent.click(screen.getByText('Elegir comuna'))
        expect(JSON.parse(screen.getByTestId('campos').textContent).comunaRegistro).toBe('Chillán')
        fireEvent.click(screen.getByText('Cambiar región'))
        expect(JSON.parse(screen.getByTestId('campos').textContent).comunaRegistro).toBe('')
        fireEvent.click(screen.getByText('Registrar usuario'))
        expect(datos.registrar).not.toHaveBeenCalled()
    })

    // Incorrecta: La validación en vivo debe detectar una comuna incompatible con la región elegida
    // Prueba corregida: Se valida la comuna al modificar la selección.
    it('Incorrecta: Detecta al instante una comuna que pertenece a otra región', () => {
        render(<MemoryRouter><Registro /></MemoryRouter>)
        fireEvent.click(screen.getByText('Elegir región'))
        fireEvent.click(screen.getByText('Comuna de otra región'))
        expect(JSON.parse(screen.getByTestId('errores').textContent).comunaRegistro).toBeTruthy()
    })
})
