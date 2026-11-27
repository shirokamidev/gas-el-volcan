import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CheckoutContainer from './CheckoutContainer'

const funciones = vi.hoisted(() => ({
    cantidad: 1,
    precio: 12000,
    carritoVacio: false,
    confirmarPedido: vi.fn(),
    actualizarProductos: vi.fn(),
    vaciarCarrito: vi.fn()
}))

vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: {
            id: 19,
            nombre: 'Elena',
            apellidoPaterno: 'Rojas',
            rut: '123456785',
            correo: 'elena.rojas@gmail.com',
            telefono: '912345678',
            region: 'Región de Ñuble',
            comuna: 'Chillán',
            direccion: 'Los Puelches 123'
        }
    })
}))

vi.mock('../context/CarritoContext', () => ({
    useCarrito: () => {
        const carrito = []
        if (!funciones.carritoVacio) {
            carrito.push({
                id: 9,
                nombre: 'Cilindro GLP',
                codigo: 'CL009',
                cantidad: funciones.cantidad,
                imagen: '/images/productos/cilindros/cilindro-11kg.svg',
                precioUnitarioVenta: funciones.precio
            })
        }
        return {
            carrito,
            vaciarCarrito: funciones.vaciarCarrito
        }
    }
}))

vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: [{ id: 9, nombre: 'Cilindro GLP', stock: 4, precioResidencial: 12000 }],
        actualizarProductos: funciones.actualizarProductos
    })
}))

vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({ confirmarPedido: funciones.confirmarPedido })
}))

function montarCheckout() {
    render(
        <MemoryRouter initialEntries={['/checkout']}>
            <Routes>
                <Route path="/checkout" element={<CheckoutContainer />} />
                <Route
                    path="/pedido-confirmado/:numero"
                    element={<p>Pedido registrado correctamente</p>}
                />
                <Route
                    path="/pago-fallido"
                    element={<p>No se pudo completar el pedido</p>}
                />
            </Routes>
        </MemoryRouter>
    )
}

async function confirmarFormulario() {
    const usuario = userEvent.setup()
    await usuario.click(screen.getByRole('checkbox'))
    await usuario.click(screen.getByRole('button', { name: /CONFIRMAR PEDIDO/ }))
}

describe('CheckoutContainer y consistencia del pedido', () => {
    beforeEach(() => {
        vi.resetAllMocks()
        funciones.cantidad = 1
        funciones.precio = 12000
        funciones.carritoVacio = false
        funciones.actualizarProductos.mockReturnValue(true)
        funciones.confirmarPedido.mockReturnValue({ numero: 'GV-549479-395906' })
    })

    // Caso correcto: la compra válida se registra una sola vez y actualiza el inventario
    // Correcta: El backend administra el inventario y el carrito se conserva si el pedido falla
    it('Correcta: Confirma una compra mediante la API y conserva el carrito si el servidor rechaza otra', async () => {
        montarCheckout()
        // No se registra un pedido sin la aceptación explícita de sus condiciones
        await userEvent.click(screen.getByRole('button', { name: /CONFIRMAR PEDIDO/ }))
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
        expect(screen.getByText('Revisa los campos marcados antes de continuar.')).toBeInTheDocument()
        await confirmarFormulario()
        expect(funciones.actualizarProductos).not.toHaveBeenCalled()
        expect(funciones.confirmarPedido).toHaveBeenCalledTimes(1)
        expect(funciones.vaciarCarrito).toHaveBeenCalledTimes(1)
        expect(screen.getByText('Pedido registrado correctamente')).toBeInTheDocument()

        cleanup()
        vi.clearAllMocks()
        funciones.confirmarPedido.mockImplementationOnce(() => {
            throw new Error('Error de la API')
        })
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.actualizarProductos).not.toHaveBeenCalled()
        expect(funciones.vaciarCarrito).not.toHaveBeenCalled()
        expect(screen.getByText('No se pudo completar el pedido')).toBeInTheDocument()

        // Las cantidades inválidas y los cambios del inventario se detienen antes de registrar
        cleanup()
        vi.clearAllMocks()
        funciones.cantidad = -1
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
        expect(screen.getByText('Revisa las cantidades y los precios de tu carrito.')).toBeInTheDocument()

        cleanup()
        vi.clearAllMocks()
        funciones.cantidad = 5
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
        expect(screen.getByText('Cambió el inventario. Revisa las cantidades de tu carrito.')).toBeInTheDocument()

        // Si el servidor rechaza el pedido, se conserva el carrito
        cleanup()
        vi.clearAllMocks()
        funciones.cantidad = 1
        funciones.confirmarPedido.mockResolvedValueOnce(null)
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.confirmarPedido).toHaveBeenCalledTimes(1)
        expect(funciones.vaciarCarrito).not.toHaveBeenCalled()
        expect(screen.getByText('No se pudo completar el pedido')).toBeInTheDocument()

        // Los importes no finitos se detienen antes de modificar existencias o emitir órdenes
        cleanup()
        vi.clearAllMocks()
        funciones.cantidad = 1
        funciones.precio = Number.POSITIVE_INFINITY
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
        expect(funciones.actualizarProductos).not.toHaveBeenCalled()
        expect(screen.getByText('Revisa las cantidades y los precios de tu carrito.')).toBeInTheDocument()

        // Un carrito vacío se rechaza antes de validar o modificar el inventario
        cleanup()
        vi.clearAllMocks()
        funciones.carritoVacio = true
        montarCheckout()
        await userEvent.click(screen.getByRole('button', { name: /CONFIRMAR PEDIDO/ }))
        expect(screen.getByText('Agrega un producto antes de continuar.')).toBeInTheDocument()
        expect(funciones.actualizarProductos).not.toHaveBeenCalled()
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
    })

    // Incorrecta: El carrito almacenado no puede definir unilateralmente el precio de un producto
    // Prueba corregida: Comprobar importes finitos y contrastar el precio del carrito con el catálogo antes de confirmar
    it('Incorrecta: Rechaza un precio unitario alterado antes de registrar la orden', async () => {
        funciones.precio = 1
        montarCheckout()
        await confirmarFormulario()
        expect(funciones.confirmarPedido).not.toHaveBeenCalled()
        expect(funciones.actualizarProductos).not.toHaveBeenCalled()
        expect(funciones.vaciarCarrito).not.toHaveBeenCalled()
        expect(screen.queryByText('Pedido registrado correctamente')).not.toBeInTheDocument()
    })
})
