import { describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import TextoConFormato from './TextoConFormato'

describe('Textos destacados de blogs y contenido legal', () => {
    // Correcta: Verifica los distintos fragmentos y conserva el texto cuando no hay formato
    it('Correcta: Presenta textos normales y destacados sin perder su contenido', () => {
        render(<p><TextoConFormato texto="Texto original" /></p>)
        expect(screen.getByText('Texto original')).toBeInTheDocument()

        cleanup()
        render(<p><TextoConFormato fragmentos={[]} texto="Sin formato" /></p>)
        expect(screen.getByText('Sin formato')).toBeInTheDocument()

        cleanup()
        render(
            <p>
                <TextoConFormato
                    fragmentos={[
                        { texto: 'Importante', negrita: true },
                        { texto: ' para la entrega', negrita: false }
                    ]}
                />
            </p>
        )
        expect(screen.getByText('Importante').tagName).toBe('STRONG')
        expect(screen.getByText('para la entrega')).toBeInTheDocument()
    })

    // Incorrecta: Un fragmento vacío no debería impedir mostrar el resto del artículo
    // Prueba corregida: Comprobar cada fragmento antes de consultar sus propiedades
    it('Incorrecta: Conserva el texto válido aunque reciba un fragmento nulo', () => {
        render(
            <p>
                <TextoConFormato
                    fragmentos={[
                        { texto: 'Primera sección', negrita: true },
                        null,
                        { texto: 'Última sección', negrita: false }
                    ]}
                />
            </p>
        )
        expect(screen.getByText('Última sección')).toBeInTheDocument()
    })
})
