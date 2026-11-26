import { describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import TextoConFormato from './TextoConFormato'

describe('Textos destacados de blogs', () => {
    // Correcta: Presenta el texto normal y las palabras destacadas
    it('Correcta: Presenta textos normales y destacados sin perder su contenido', () => {
        render(<p><TextoConFormato texto="Texto original" /></p>)
        expect(screen.getByText('Texto original')).toBeInTheDocument()
        cleanup()
        render(<p><TextoConFormato texto="**Importante** para la entrega" /></p>)
        expect(screen.getByText('Importante').tagName).toBe('STRONG')
        expect(screen.getByText('para la entrega')).toBeInTheDocument()
    })

    // Incorrecta: Una marca incompleta no debe ocultar el texto original
    // Prueba corregida: Presentar el texto sin aplicar negrita cuando no existe un cierre
    it('Incorrecta: Conserva el texto con una marca incompleta', () => {
        render(<p><TextoConFormato texto="Revisa **las conexiones" /></p>)
        expect(screen.getByText('Revisa **las conexiones')).toBeInTheDocument()
        expect(document.querySelector('strong')).toBeNull()
    })

    // Correcta: Presenta el enlace y los estilos sin interpretar HTML
    it('Correcta: Renderiza un enlace seguro con texto destacado', () => {
        render(<TextoConFormato texto="[**Tienda**](/productos)" />)
        const enlace = screen.getByRole('link', { name: 'Tienda' })
        expect(enlace).toHaveAttribute('href', '/productos')
        expect(enlace.querySelector('strong')).toBeInTheDocument()
    })

    // Incorrecta: El texto de una publicación no debe ejecutar HTML ni protocolos peligrosos
    // Prueba corregida: Presenta el contenido inseguro exclusivamente como texto
    it('Incorrecta: No genera etiquetas o enlaces inseguros', () => {
        const { container } = render(<TextoConFormato texto="[Tienda](javascript:alert) <img src=x onerror=alert(1)>" />)
        expect(container.querySelector('a')).toBeNull()
        expect(container.querySelector('img')).toBeNull()
    })

})
