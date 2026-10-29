import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import DetalleProductoContainer from './DetalleProductoContainer'

const datos = vi.hoisted(() => ({ productos: [], agregar: vi.fn() }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../context/CarritoContext', () => ({
    useCarrito: () => ({
        agregarAlCarrito: datos.agregar
    })
}))
vi.mock('../services/categoriasLocales', () => ({
    cargarCategorias: () => [{
        id: 1,
        valor: 'cilindros',
        label: 'Cilindros'
    }]
}))
vi.mock('../components/organisms/DetalleProductoContenido', () => ({ default: propiedades => <section>
    <output data-testid="producto">{propiedades.producto && propiedades.producto.nombre}{!propiedades.producto && 'no encontrado'}</output>
    <output data-testid="relacionados">{propiedades.productosRelacionados.length}</output>
    <output data-testid="stockBajo">{String(propiedades.stockBajo)}</output>
    <button onClick={propiedades.sumar}>Sumar</button><button onClick={propiedades.handleAgregar}>Agregar</button>
</section> }))

const base = { id: 7, codigo: 'CL007', nombre: 'Cilindro 5 kg', categoria: 'cilindros', stock: 2, stockCritico: 3, precioResidencial: 14000, precioComercial: 13000 }
describe('Detalle de producto y cantidad efectiva del carrito', () => {
    // Correcta: La ficha relaciona productos de su categoría y respeta la cantidad disponible
    it('Correcta: Agrega unidades y mantiene productos relacionados de la misma categoría', () => {
        datos.productos = [base, { ...base, id: 8, nombre: 'Cilindro 11 kg', stock: 7 }]
        datos.agregar.mockClear()
        const { rerender } = render(<DetalleProductoContainer idProducto="7" />)
        expect(screen.getByTestId('relacionados')).toHaveTextContent('1')
        expect(screen.getByTestId('stockBajo')).toHaveTextContent('true')
        fireEvent.click(screen.getByText('Sumar'))
        fireEvent.click(screen.getByText('Agregar'))
        expect(datos.agregar).toHaveBeenCalledWith(7, 2)

        // Producto eliminado del catálogo después de consultar su ficha
        datos.productos = []
        rerender(<DetalleProductoContainer idProducto="7" />)
        expect(screen.getByTestId('producto')).toHaveTextContent('no encontrado')
        fireEvent.click(screen.getByText('Agregar'))
        expect(datos.agregar).toHaveBeenCalledTimes(1)

        // Producto agotado y sin artículos de su misma categoría
        datos.productos = [{ ...base, stock: 0, stockCritico: 3 }]
        rerender(<DetalleProductoContainer idProducto="7" />)
        expect(screen.getByTestId('relacionados')).toHaveTextContent('0')
        expect(screen.getByTestId('stockBajo')).toHaveTextContent('false')
        fireEvent.click(screen.getByText('Agregar'))
        expect(datos.agregar).toHaveBeenCalledTimes(1)
    })

    // Incorrecta: Un producto que perdió el dato de inventario no debería poder reservar unidades
    // Prueba corregida: Validar el stock como cantidad numérica no negativa antes de actualizar compras o inventario
    it('Incorrecta: Rechaza pedidos de fichas que carecen de stock verificable', () => {
        datos.productos = [{ ...base, stock: undefined }]
        datos.agregar.mockClear()
        render(<DetalleProductoContainer idProducto="7" />)
        fireEvent.click(screen.getByText('Agregar'))
        expect(datos.agregar).not.toHaveBeenCalled()
    })
})
