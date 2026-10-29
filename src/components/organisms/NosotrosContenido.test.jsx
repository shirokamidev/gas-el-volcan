import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import NosotrosContenido from './NosotrosContenido'

describe('Historia de la distribuidora y paneles de misión y visión', () => {
    // Correcta: Las tarjetas permiten explorar la misión y la visión sin perder el contenido institucional
    it('Correcta: Conserva ambas tarjetas y comunica la apertura de la misión', () => {
        const cambiarProposito = vi.fn()
        render(<NosotrosContenido propositoActivo={null} cambiarProposito={cambiarProposito} />)
        expect(screen.getByRole('heading', { name: /Equipo de Desarrollo/i })).toBeInTheDocument()
        expect(screen.getByText('Ingeniería Frontend y UI/UX')).toBeInTheDocument()
        expect(screen.getByText('Lógica de Negocio y Persistencia')).toBeInTheDocument()
        expect(screen.getByText('Aseguramiento de Calidad y Documentación')).toBeInTheDocument()
        expect(screen.getByText(/Especificación de Requisitos de Software \(ERS\)/)).toBeInTheDocument()
        const opciones = screen.getAllByRole('checkbox')
        expect(opciones.length).toBeGreaterThanOrEqual(2)
        fireEvent.click(opciones[0])
        expect(cambiarProposito).toHaveBeenCalled()
    })

    // Incorrecta: Al expandir la misión, su control debe anunciar explícitamente el estado de la sección
    // Prueba corregida: Restablecer la tarjeta seleccionada cuando desaparezca su contenido o cambie la información
    it('Incorrecta: Comunica la expansión de misión a las tecnologías de asistencia', () => {
        render(<NosotrosContenido propositoActivo="mision" cambiarProposito={vi.fn()} />)
        const mision = screen.getAllByRole('checkbox')[0]
        expect(mision).toBeChecked()
        expect(mision).toHaveAttribute('aria-expanded', 'true')
    })
})
