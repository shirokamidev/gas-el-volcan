import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminProductos from './AdminProductos'

const datos = vi.hoisted(() => ({ productos: [], eliminar: vi.fn() }))
// La página administra productos y necesita consultar los pedidos pendientes.
vi.mock('../../../context/OrdenesContext', () => ({
    useOrdenes: () => ({ ordenes: [] })
}))
vi.mock('../../../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos,
        eliminarProducto: datos.eliminar
    })
}))
vi.mock('../../../services/almacenamientoDatos', () => ({
    obtenerLimiteCritico: propiedades => propiedades.stockCritico || 0
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

describe('Página de productos y acciones sobre el inventario', () => {
    // Correcta: Buscar y eliminar deben operar sobre el mismo inventario que muestra la tabla
    it('Correcta: Filtra un código y confirma la eliminación del producto correspondiente', () => {
        datos.productos = [
            { id: 7, codigo: 'CL007', nombre: 'Gas 5 kg', categoria: 'cilindros', precioResidencial: 12000, precioComercial: 10000, stock: 3, stockCritico: 2 },
            { id: 8, codigo: 'CL008', nombre: 'Gas 11 kg', categoria: 'cilindros', precioResidencial: 24000, precioComercial: 22000, stock: 1, stockCritico: 3 }
        ]
        datos.eliminar.mockClear()
        vi.stubGlobal('confirm', vi.fn(() => true))
        render(<MemoryRouter><AdminProductos /></MemoryRouter>)
        fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar producto' }), { target: { value: 'CL008' } })
        expect(screen.getByText('Gas 11 kg')).toBeInTheDocument()
        expect(screen.queryByText('Gas 5 kg')).not.toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Eliminar Gas 11 kg' }))
        expect(datos.eliminar).toHaveBeenCalledWith(8)
    })

    // Incorrecta: El inventario no debe desaparecer por completo si una ficha persistida es nula
    // Prueba corregida: Filtrar registros nulos antes de normalizar códigos y calcular existencias
    it('Incorrecta: Conserva el listado válido al recuperar un producto nulo', () => {
        datos.productos = [null, { id: 8, codigo: 'CL008', nombre: 'Gas 11 kg', categoria: 'cilindros', precioResidencial: 24000, precioComercial: 22000, stock: 1, stockCritico: 3 }]
        expect(() => render(<MemoryRouter><AdminProductos /></MemoryRouter>)).not.toThrow()
        expect(screen.getByText('Gas 11 kg')).toBeInTheDocument()
    })
})
