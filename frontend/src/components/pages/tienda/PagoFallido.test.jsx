import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { cargarCarrito } from '../../../services/almacenamientoCarrito'
import PagoFallido from './PagoFallido'

function mostrarFallo(motivo) {
    return render(<MemoryRouter initialEntries={[{
        pathname: '/pago-fallido', state: { motivo }
    }]}>
        <Routes><Route path="/pago-fallido" element={<PagoFallido />} /></Routes>
    </MemoryRouter>)
}

describe('PagoFallido', () => {
    // Correcta: Distingue un pedido no registrado de un cobro y permite volver a checkout
    it('Correcta: Distingue un pedido no registrado de un cobro y permite volver a checkout', () => {
        mostrarFallo('No fue posible registrar el pedido en este navegador.')
        expect(screen.getByRole('heading', { name: 'Pago no realizado' })).toBeInTheDocument()
        expect(screen.getByText(/No se efectuó ningún cobro/)).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /VOLVER AL CHECKOUT/ })).toHaveAttribute('href', '/checkout')
        expect(screen.queryByText(/pedido registrado correctamente/i)).not.toBeInTheDocument()
    })

    // Una página de fallo puede abrirse desde un marcador, sin orden fallida
    // Incorrecta: Se contrasta la promesa de recuperación con los datos reales persistidos
    // Prueba corregida: Comunicar conservación de artículos solo si existen realmente
    it('Incorrecta: La recuperación no promete artículos inexistentes en una visita directa', () => {
        localStorage.removeItem('carritoVolcan')
        expect(cargarCarrito()).toHaveLength(0)
        render(<MemoryRouter initialEntries={['/pago-fallido']}>
            <Routes><Route path="/pago-fallido" element={<PagoFallido />} /></Routes>
        </MemoryRouter>)
        const aviso = screen.getByRole('alert')
        expect(aviso).toBeInTheDocument()
        expect(aviso).not.toHaveTextContent(/Los artículos permanecen en tu carrito/i)
        expect(screen.getByRole('link', { name: /VOLVER AL CHECKOUT/ })).toBeInTheDocument()
    })
})
