import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ConfirmacionContenido from './ConfirmacionContenido'

vi.mock('./DetalleOrden', () => ({
    default: ({
        orden
    }) => <p>Detalle: {orden.numero}</p>
}))

describe('Confirmación de compra y navegación posterior', () => {
    // Correcta: La confirmación mantiene el folio y permite volver al inicio
    it('Correcta: Presenta el comprobante y un regreso directo al inicio', () => {
        const orden = { numero: 'GV-952235-362586', total: 17500, productos: [{ id: 1, cantidad: 1 }] }
        render(<MemoryRouter><ConfirmacionContenido orden={orden} /></MemoryRouter>)
        expect(screen.getByText('Detalle: GV-952235-362586')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Mis compras' })).toHaveAttribute('href', '/mi-cuenta/pedidos')
        expect(screen.queryByRole('link', { name: 'MIS COMPRAS' })).not.toBeInTheDocument()
        expect(screen.getByText('¡Tu pedido fue registrado!')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /VOLVER A INICIO/i })).toHaveAttribute('href', '/')
        expect(screen.queryByRole('link', { name: /RASTREAR PEDIDO/i })).not.toBeInTheDocument()
        expect(screen.getByText('Detalle: GV-952235-362586')).toBeInTheDocument()
    })

    // Incorrecta: Una compra sin artículos no debería anunciarse como registrada
    // Prueba corregida: Validar que exista al menos un producto antes de presentar la confirmación
    it('Incorrecta: No confirma pedidos que carecen de productos', () => {
        render(<MemoryRouter><ConfirmacionContenido orden={{ numero: 'GV-684219-572361', productos: [] }} /></MemoryRouter>)
        expect(screen.queryByText('¡Tu pedido fue registrado!')).not.toBeInTheDocument()
    })
})
