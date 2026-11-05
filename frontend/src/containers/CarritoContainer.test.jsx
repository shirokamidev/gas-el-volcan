import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CarritoContainer from './CarritoContainer'

const estado = vi.hoisted(() => ({
    carrito: [],
    usuarioActual: { id: 1 },
    vaciarCarrito: vi.fn()
}))
vi.mock('../context/CarritoContext', () => ({
    useCarrito: () => ({
        carrito: estado.carrito,
        sumarCantidad: vi.fn(),
        restarCantidad: vi.fn(),
        eliminarDelCarrito: vi.fn(),
        vaciarCarrito: estado.vaciarCarrito
    })
}))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({ usuarioActual: estado.usuarioActual })
}))

function montar() {
    return render(<MemoryRouter initialEntries={['/carrito']}>
        <Routes>
            <Route path="/carrito" element={<CarritoContainer />} />
            <Route path="/checkout" element={<p>Checkout alcanzado</p>} />
            <Route path="/login" element={<p>Acceso solicitado</p>} />
        </Routes>
    </MemoryRouter>)
}

describe('CarritoContainer y acceso a checkout', () => {
    beforeEach(() => {
        estado.usuarioActual = { id: 1 }
        estado.vaciarCarrito.mockClear()
        estado.carrito = [{ id: 8, nombre: 'Cilindro', categoria: 'cilindros', codigo: 'CL008',
            precioResidencial: 6500, precioComercial: 6000, precioUnitarioVenta: 6500,
            stock: 3, cantidad: 1, imagen: '/images/productos/cilindros/cilindro-5kg.svg' }]
    })

    // Correcta: Una compra con productos válidos debe permitir avanzar con sesión iniciada
    it('Correcta: Dirige al checkout cuando el usuario tiene una compra válida', async () => {
        const vista = montar()
        const codigo = screen.getByLabelText('Cupón de descuento')

        // Los cupones vacíos e inexistentes deben informar el error sin descontar dinero
        await userEvent.click(screen.getByRole('button', { name: 'APLICAR' }))
        expect(screen.getByText('Cupón inválido.')).toBeInTheDocument()
        // El error se cierra al pulsar fuera del formulario sin borrar el carrito
        await userEvent.click(screen.getByRole('heading', { name: 'Mi carrito de compras' }))
        expect(screen.queryByText('Cupón inválido.')).not.toBeInTheDocument()
        await userEvent.type(codigo, 'DESCONOCIDO')
        await userEvent.click(screen.getByRole('button', { name: 'APLICAR' }))
        expect(screen.getByText('Cupón inválido.')).toBeInTheDocument()

        // Un cupón válido cambia el importe y se restablece al ingresar otro código
        await userEvent.clear(codigo)
        await userEvent.type(codigo, 'volcan15')
        await userEvent.click(screen.getByRole('button', { name: 'APLICAR' }))
        expect(screen.getByText('Cupón del 15% aplicado.')).toBeInTheDocument()
        expect(screen.getByText('Descuento aplicado')).toBeInTheDocument()
        await userEvent.clear(codigo)
        await userEvent.type(codigo, 'INVALIDO')
        await userEvent.click(screen.getByRole('button', { name: 'APLICAR' }))
        expect(screen.queryByText('Descuento aplicado')).not.toBeInTheDocument()

        // Rechazar el vaciado conserva los productos y confirmarlo llama al contexto
        const confirmacion = vi.fn()
        confirmacion.mockReturnValueOnce(false)
        confirmacion.mockReturnValueOnce(true)
        vi.stubGlobal('confirm', confirmacion)
        await userEvent.click(screen.getByRole('button', { name: /VACIAR CARRITO/ }))
        expect(estado.vaciarCarrito).not.toHaveBeenCalled()
        await userEvent.click(screen.getByRole('button', { name: /VACIAR CARRITO/ }))
        expect(estado.vaciarCarrito).toHaveBeenCalledTimes(1)
        vi.unstubAllGlobals()

        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }))
        expect(screen.getByText('Checkout alcanzado')).toBeInTheDocument()
        vista.unmount()

        // Sin iniciar sesión el mismo producto debe llevar al formulario de acceso
        estado.usuarioActual = null
        montar()
        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }))
        expect(screen.getByText('Acceso solicitado')).toBeInTheDocument()

        // Comprobación adicional: El aviso de existencias cambia entre agotado y disponible
        cleanup()
        estado.usuarioActual = { id: 1 }
        estado.carrito = [{ ...estado.carrito[0], stock: 0 }]
        montar()
        expect(screen.getByText('Sin stock')).toBeInTheDocument()
        cleanup()
        estado.carrito = [{ ...estado.carrito[0], stock: 20 }]
        montar()
        expect(screen.getByText('20 disponibles')).toBeInTheDocument()

        cleanup()
        estado.carrito = [{ ...estado.carrito[0], stock: 1, stockCritico: 2 }]
        montar()
        expect(screen.getByText('¡Últimas 1 unidades!')).toBeInTheDocument()
    })

    // La navegación no debería llevar a confirmar un pedido con importe cero por carrito vacío
    // Incorrecta: Una línea persistida con cantidad cero no constituye una compra
    // Prueba corregida: Validar el carrito antes de navegar, independientemente del botón visual
    it('Incorrecta: No navega al checkout desde una línea restaurada sin unidades', async () => {
        estado.carrito = [{
            id: 8, nombre: 'Cilindro', categoria: 'cilindros', codigo: 'CL008',
            precioResidencial: 6500, precioComercial: 6000, precioUnitarioVenta: 6500,
            stock: 3, cantidad: 0, imagen: '/images/productos/cilindros/cilindro-5kg.svg'
        }]
        montar()
        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }))
        expect(screen.queryByText('Checkout alcanzado')).not.toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Mi carrito de compras' })).toBeInTheDocument()
    })
})
