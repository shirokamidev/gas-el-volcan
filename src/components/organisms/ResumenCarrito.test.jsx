import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ResumenCarrito from './ResumenCarrito'
import CarritoContainer from '../../containers/CarritoContainer'

const estado = vi.hoisted(() => ({ carrito: [], usuario: { id: 20 } }))
vi.mock('../../hooks/useAuth', () => ({
    useAuth: () => ({ usuarioActual: estado.usuario })
}))
vi.mock('../../context/CarritoContext', () => ({
    useCarrito: () => ({
        carrito: estado.carrito,
        sumarCantidad: vi.fn(), restarCantidad: vi.fn(), eliminarDelCarrito: vi.fn(), vaciarCarrito: vi.fn()
    })
}))

function mostrar(total) {
    render(<MemoryRouter><ResumenCarrito
        subtotal={total} total={total} descuento={0} cupon=""
        setCupon={vi.fn()} mensajeCupon="" aplicarCupon={vi.fn(evento => evento.preventDefault())}
        continuar={vi.fn()}
    /></MemoryRouter>)
}

describe('Resumen de compra', () => {
    // Correcta: Muestra la suma recibida y el enlace para seguir comprando
    it('Correcta: Muestra la suma recibida y el enlace para seguir comprando', () => {
        mostrar(10000)
        expect(screen.getAllByText('$10.000')).toHaveLength(2)
        expect(screen.getByText('TOTAL').tagName).toBe('STRONG')
        expect(screen.getByRole('link', { name: 'Seguir comprando' })).toHaveAttribute('href', '/productos')
    })

    // Un importe persistido que no es un número puede contaminar el total del
    // Incorrecta: Resumen. Comprobamos la consecuencia de navegar, no props inventadas
    // Prueba corregida: Rechazar totales no finitos en el container antes del checkout
    it('Incorrecta: El resumen integrado bloquea el checkout ante un precio no finito', async () => {
        estado.carrito = [{
            id: 8, codigo: 'CL008', nombre: 'Cilindro', categoria: 'cilindros',
            imagen: '/images/productos/cilindros/cilindro-5kg.svg',
            precioResidencial: 9000, precioComercial: 8500,
            precioUnitarioVenta: Number.NaN, cantidad: 1, stock: 4
        }]
        render(<MemoryRouter initialEntries={['/carrito']}>
            <Routes>
                <Route path="/carrito" element={<CarritoContainer />} />
                <Route path="/checkout" element={<h2>Destino de checkout</h2>} />
            </Routes>
        </MemoryRouter>)
        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }))
        expect(screen.queryByRole('heading', { name: 'Destino de checkout' })).not.toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Resumen de compra' })).toBeInTheDocument()
    })
})
