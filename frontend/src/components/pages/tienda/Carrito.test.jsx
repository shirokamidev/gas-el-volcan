import { beforeEach, describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Carrito from './Carrito'
const estadoCarrito = vi.hoisted(() => ({
    cantidad: 1
}))
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: null
    })
}))
vi.mock('../../../context/CarritoContext', () => ({
    useCarrito: () => ({
        carrito: [{
            id: 88,
            codigo: 'CL088',
            nombre: 'Cilindro de ensayo',
            categoria: 'cilindros',
            imagen: '/images/productos/cilindros/cilindro-5kg.svg',
            precioResidencial: 10000,
            precioComercial: 9000,
            precioUnitarioVenta: 10000,
            cantidad: estadoCarrito.cantidad,
            stock: 10
        }],
        sumarCantidad: vi.fn(),
        restarCantidad: vi.fn(),
        eliminarDelCarrito: vi.fn(),
        vaciarCarrito: vi.fn()
    })
}))
function mostrarCarrito() {
    return render(<MemoryRouter>
        <Carrito />
    </MemoryRouter>)
}
describe('Carrito', () => {
    beforeEach(() => {
        estadoCarrito.cantidad = 1
    })
    // Correcta: El descuento solo debe aplicarse cuando el cupón es válido
    it('Correcta: Calcula el 15 por ciento del cupón usando un producto de prueba', async () => {
        mostrarCarrito()
        const usuario = userEvent.setup()
        await usuario.type(screen.getByRole('textbox', {
            name: 'Cupón de descuento'
        }), 'VOLCAN15')
        await usuario.click(screen.getByRole('button', {
            name: 'APLICAR'
        }))
        expect(screen.getByText('Cupón del 15% aplicado.')).toBeInTheDocument()
        expect(screen.getByText('$8.500')).toBeInTheDocument()
    })

    // Incorrecta: Una cantidad corrupta en el carrito no puede convertirse en un subtotal negativo
    // Prueba corregida: Validar cantidades recuperadas antes de calcular total y habilitar Continuar
    it('Incorrecta: No permite calcular una compra con unidades negativas recuperadas', () => {
        estadoCarrito.cantidad = -3
        mostrarCarrito()
        expect(screen.queryAllByText('$-30.000')).toHaveLength(0)
        expect(screen.getByRole('button', { name: 'CONTINUAR' })).toBeDisabled()
    })
})
