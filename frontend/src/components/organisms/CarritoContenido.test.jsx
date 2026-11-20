import { beforeEach, describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CarritoContenido from './CarritoContenido'
import CarritoContainer from '../../containers/CarritoContainer'

const estado = vi.hoisted(() => ({ carrito: [], usuario: { id: 20 }, vaciar: vi.fn() }))
vi.mock('../../hooks/useAuth', () => ({
    useAuth: () => ({ usuarioActual: estado.usuario })
}))
vi.mock('../../context/CarritoContext', () => ({
    useCarrito: () => ({
        carrito: estado.carrito,
        sumarCantidad: vi.fn(), restarCantidad: vi.fn(), eliminarDelCarrito: vi.fn(),
        vaciarCarrito: estado.vaciar
    })
}))

const cilindro = {
    id: 8, codigo: 'CL008', nombre: 'Cilindro 5 kg', categoria: 'cilindros',
    imagen: '/images/productos/cilindros/cilindro-5kg.svg',
    precioResidencial: 9000, precioComercial: 8500, precioUnitarioVenta: 9000,
    cantidad: -2, stock: 4
}

describe('CarritoContenido', () => {
    beforeEach(() => {
        estado.carrito = []
    })

    // Correcta: Muestra el estado vacío sin presentar un resumen de compra
    it('Correcta: Muestra el estado vacío sin presentar un resumen de compra', () => {
        render(<MemoryRouter><CarritoContenido
            carrito={[]} subtotal={0} total={0} descuento={0} cupon=""
            setCupon={vi.fn()} aplicarCupon={vi.fn()} sumar={vi.fn()}
            restar={vi.fn()} eliminar={vi.fn()} vaciar={vi.fn()} continuar={vi.fn()}
        /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeInTheDocument()
        expect(screen.queryByText('Resumen de compra')).not.toBeInTheDocument()
    })

    // Una línea restaurada con cantidad negativa llega a la composición visual
    // Incorrecta: Desde el container real y no debe alcanzar el siguiente paso de la compra
    // Prueba corregida: Validar unidades e importes en CarritoContainer antes de navegar
    it('Incorrecta: El carrito integrado no permite continuar desde una cantidad negativa persistida', async () => {
        estado.carrito = [{ ...cilindro }]
        render(<MemoryRouter initialEntries={['/carrito']}>
            <Routes>
                <Route path="/carrito" element={<CarritoContainer />} />
                <Route path="/checkout" element={<h2>Destino de checkout</h2>} />
            </Routes>
        </MemoryRouter>)
        expect(screen.getByText('-2')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }))
        expect(screen.queryByRole('heading', { name: 'Destino de checkout' })).not.toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Mi carrito de compras' })).toBeInTheDocument()
    })
})
