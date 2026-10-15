import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import TarjetaProductoContainer from './TarjetaProductoContainer'

const funciones = vi.hoisted(() => ({ agregar: vi.fn() }))
vi.mock('../context/CarritoContext', () => ({
    useCarrito: () => ({
        agregarAlCarrito: funciones.agregar
    })
}))

const producto = { id: 88, codigo: 'PR088', nombre: 'Cilindro 5 kg', descripcion: 'Gas de uso doméstico', categoria: 'cilindros', stock: 2, precioResidencial: 13000, precioComercial: 12500, imagen: '/gas.jpg' }

describe('Compra desde tarjeta de catálogo', () => {
    beforeEach(() => funciones.agregar.mockClear())

    // Correcta: La cantidad elegida en la tarjeta debe coincidir con la que recibe el carrito
    it('Correcta: Agrega exactamente las unidades seleccionadas sin superar existencias', async () => {
        render(<MemoryRouter><TarjetaProductoContainer producto={producto} /></MemoryRouter>)
        const botonesSumar = screen.getAllByRole('button', { name: /aumentar|sumar|\+/i })
        await userEvent.click(botonesSumar[0])
        await userEvent.click(screen.getByRole('button', { name: 'AGREGAR AL CARRITO' }))
        expect(funciones.agregar).toHaveBeenCalledWith(88, 2)
    })

    // Incorrecta: Un registro sin existencia informada no permite confirmar unidades en el carrito
    // Prueba corregida: Validar existencias y cantidades antes de permitir una operación de compra o administración
    it('Incorrecta: Bloquea la compra si el producto carece del dato de inventario', () => {
        render(<MemoryRouter><TarjetaProductoContainer producto={{ ...producto, stock: undefined }} /></MemoryRouter>)
        expect(screen.getByRole('button', { name: 'AGREGAR AL CARRITO' })).toBeDisabled()
    })
})
