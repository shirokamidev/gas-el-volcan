import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import EtiquetaEstado from './EtiquetaEstado'

describe('EtiquetaEstado', () => {
    // Correcta: Un estado conocido conserva la semántica visual de su etapa
    it('Correcta: Identifica entregado como estado final', () => {
        const { rerender } = render(<EtiquetaEstado estado="Entregado" />)
        expect(screen.getByText('Entregado')).toHaveClass('estado-pedido--entregado')

        // Cambios de etapa del mismo pedido
        rerender(<EtiquetaEstado estado="En camino" />)
        expect(screen.getByText('En camino')).toHaveClass('estado-pedido--camino')
        rerender(<EtiquetaEstado estado="Cancelado" />)
        expect(screen.getByText('Cancelado')).toHaveClass('estado-pedido--cancelado')
        rerender(<EtiquetaEstado estado="En preparación" />)
        expect(screen.getByText('En preparación')).toHaveClass('estado-pedido--proceso')
    })

    // Incorrecta: Un estado ajeno al catálogo no puede parecer una etapa válida
    // Prueba corregida: Diferenciar los estados desconocidos de los pedidos en preparación
    it('Incorrecta: No clasifica un estado desconocido como pedido en preparación', () => {
        render(<EtiquetaEstado estado="Estado corrupto" />)
        expect(screen.getByText('Estado corrupto')).not.toHaveClass('estado-pedido--proceso')
    })
})
