import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import TarjetaProducto from './TarjetaProducto'
const producto = {
    id: 52,
    nombre: 'Cilindro de prueba',
    codigo: 'CL052',
    descripcion: 'Uso residencial',
    categoria: 'cilindros',
    stock: 3,
    imagen: '/falso/cilindro.svg'
}
function mostrar(stock, agregar) {
    return render(
        <MemoryRouter>
            <TarjetaProducto
                producto={{ ...producto, stock }}
                cantidad={1}
                restar={vi.fn()}
                sumar={vi.fn()}
                handleAgregar={agregar}
                precioResidencialFormateado="6.500"
                precioComercialFormateado="6.000"
                rutaDetalle="/producto/52"
            />
        </MemoryRouter>
    )
}
describe('TarjetaProducto', () => {
    // Correcta: La tarjeta recibe datos inventados y usa un callback de compra
    it('Correcta: Prueba de fuego: permite comprar con datos inventados sin acceder a la red', async () => {
        const agregar = vi.fn()
        mostrar(3, agregar)
        expect(screen.getByRole('heading', {
            name: 'Cilindro de prueba'
        })).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', {
            name: 'AGREGAR AL CARRITO'
        }))
        expect(agregar).toHaveBeenCalledOnce()
    })

    // Incorrecta: No conocer la disponibilidad jamás puede habilitar la acción de agregar
    // Prueba corregida: Deshabilitar Agregar si stock no es un entero positivo conocido
    it('Incorrecta: Bloquea la compra si falta el dato de stock', async () => {
        const agregar = vi.fn()
        const productoSinStock = { ...producto, stock: undefined }
        render(
            <MemoryRouter>
                <TarjetaProducto
                    producto={productoSinStock}
                    cantidad={1}
                    restar={vi.fn()}
                    sumar={vi.fn()}
                    handleAgregar={agregar}
                    precioResidencialFormateado="6.500"
                    precioComercialFormateado="6.000"
                    rutaDetalle="/detalle/1"
                />
            </MemoryRouter>
        )
        const boton = screen.getByRole('button', { name: 'AGREGAR AL CARRITO' })
        expect(boton).toBeDisabled()
        await userEvent.click(boton)
        expect(agregar).not.toHaveBeenCalled()
    })
})
