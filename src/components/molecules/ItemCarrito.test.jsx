import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ItemCarrito from './ItemCarrito'

const articulo = {
    id: 408, codigo: 'CL408', nombre: 'Cilindro de prueba', categoria: 'cilindros',
    imagen: '/images/productos/cilindros/cilindro-5kg.svg', precioUnitarioVenta: 6500,
    precioResidencial: 6500, precioComercial: 6000, stock: 1, cantidad: 1,
    mensajeStock: '1 disponible', alertaStock: true
}
function montar(item, sumar = vi.fn()) {
    return render(<MemoryRouter>
        <ItemCarrito item={item} sumar={sumar} restar={vi.fn()} eliminar={vi.fn()} />
    </MemoryRouter>)
}

describe('Acciones por artículo de carrito', () => {
    // Correcta: La identidad del producto debe mantenerse en el enlace y en la acción de borrar
    it('Correcta: Identifica el producto de forma inequívoca', () => {
        const sumar = vi.fn()
        const restar = vi.fn()
        const eliminar = vi.fn()
        const articuloEditable = { ...articulo, stock: 3, cantidad: 2 }
        const { rerender } = render(<MemoryRouter>
            <ItemCarrito item={articuloEditable} sumar={sumar} restar={restar} eliminar={eliminar} />
        </MemoryRouter>)

        expect(screen.getByRole('link', { name: 'Cilindro de prueba' })).toHaveAttribute('href', '/producto/408')
        const botonEliminar = screen.getByRole('button', { name: 'Quitar Cilindro de prueba del carrito' })
        expect(botonEliminar).toBeInTheDocument()
        expect(screen.getByText('Comercial: $6.000').closest('strong')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Restar unidad' }))
        fireEvent.click(screen.getByRole('button', { name: 'Sumar unidad' }))
        fireEvent.click(botonEliminar)
        expect(restar).toHaveBeenCalledWith(408)
        expect(sumar).toHaveBeenCalledWith(408)
        expect(eliminar).toHaveBeenCalledWith(408)

        // La advertencia de inventario depende de los datos, no del carrito compartido
        rerender(<MemoryRouter>
            <ItemCarrito item={{ ...articulo, alertaStock: false, mensajeStock: 'Disponible' }}
                sumar={sumar} restar={restar} eliminar={eliminar} />
        </MemoryRouter>)
        expect(screen.getByText('Disponible')).toHaveClass('texto-stock')
        expect(screen.getByRole('button', { name: 'Restar unidad' })).toBeDisabled()
    })

    // Incorrecta: El control de cantidad debe impedir desde la interfaz una acción sin stock
    // Prueba corregida: Validar las unidades y los límites de compra al reconstruir o actualizar el carrito
    it('Incorrecta: No ofrece sumar si la cantidad ya agotó las existencias', async () => {
        const sumar = vi.fn()
        montar(articulo, sumar)
        const boton = screen.getByRole('button', { name: 'Sumar unidad' })
        expect(boton).toBeDisabled()
        expect(sumar).not.toHaveBeenCalled()
    })
})
