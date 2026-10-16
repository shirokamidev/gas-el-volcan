import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import NosotrosContainer from './NosotrosContainer'

vi.mock('../components/organisms/NosotrosContenido', () => ({ default: propiedades => <section>
    <output data-testid="proposito">{propiedades.propositoActivo || 'ninguno'}</output>
    <button onClick={() => propiedades.cambiarProposito('mision')}>Abrir misión</button>
    <button onClick={() => propiedades.cambiarProposito('vision')}>Abrir visión</button>
    <button onClick={() => propiedades.cambiarProposito('seccion-inexistente')}>Abrir sección desconocida</button>
</section> }))

describe('Estado de los paneles de misión y visión', () => {
    // Correcta: Las secciones informativas se alternan sin dejar dos paneles abiertos a la vez
    it('Correcta: Cambia de misión a visión y cierra un panel al seleccionarlo de nuevo', () => {
        render(<NosotrosContainer />)
        fireEvent.click(screen.getByText('Abrir misión'))
        expect(screen.getByTestId('proposito')).toHaveTextContent('mision')
        fireEvent.click(screen.getByText('Abrir visión'))
        expect(screen.getByTestId('proposito')).toHaveTextContent('vision')
        fireEvent.click(screen.getByText('Abrir visión'))
        expect(screen.getByTestId('proposito')).toHaveTextContent('ninguno')
    })

    // Incorrecta: Los identificadores desconocidos no deben poder activar contenido inexistente
    // Prueba corregida: Validar el identificador recuperado antes de guardar y conservar su unicidad
    it('Incorrecta: Mantiene cerrado el panel ante un identificador de sección desconocido', () => {
        render(<NosotrosContainer />)
        fireEvent.click(screen.getByText('Abrir sección desconocida'))
        expect(screen.getByTestId('proposito')).toHaveTextContent('ninguno')
    })
})
