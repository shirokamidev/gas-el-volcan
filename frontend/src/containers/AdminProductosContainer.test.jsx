import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import AdminProductosContainer from './AdminProductosContainer'

const datos = vi.hoisted(() => ({ productos: [], ordenes: [], eliminar: vi.fn() }))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({ ordenes: datos.ordenes })
}))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos,
        eliminarProducto: datos.eliminar
    })
}))
vi.mock('../services/almacenamientoDatos', () => ({
    obtenerLimiteCritico: propiedades => propiedades.stockCritico || 0
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        children
    }) => <main>{children}</main>
}))
vi.mock('../components/organisms/AdminTablaProductos', () => ({ default: propiedades => <section>
    <output data-testid="productos">{JSON.stringify(propiedades.productos)}</output>
    <button onClick={() => propiedades.setBuscar('CILINDRO 11')}>Filtrar inventario</button>
    <button onClick={() => propiedades.eliminar(7, 'Cilindro 5 kg')}>Eliminar producto</button>
</section> }))

describe('Listado administrativo y conservación del inventario', () => {
    // Correcta: Buscar una referencia debe conservar la advertencia de stock y normalizar las tildes
    it('Correcta: Filtra códigos y nombres sin perder el estado de stock crítico', () => {
        datos.productos = [{ id: 7, codigo: 'CL007', nombre: 'Cilindro 5 kg', stock: 0, stockCritico: 2 }, { id: 8, codigo: 'CL008', nombre: 'Cilindro 11 kg', stock: 1, stockCritico: 3 }]
        render(<AdminProductosContainer />)
        fireEvent.click(screen.getByText('Filtrar inventario'))
        const visibles = JSON.parse(screen.getByTestId('productos').textContent)
        expect(visibles).toHaveLength(1)
        expect(visibles[0]).toMatchObject({ id: 8, stockEnAlerta: true })
    })

    // Incorrecta: Eliminar no debe permitir borrar un registro que sigue ligado a despachos
    // Prueba corregida: Verificar la propiedad del pedido y validar los datos antes de mostrarlo o modificarlo
    it('Incorrecta: Protege un producto comprometido en pedidos vigentes antes de borrarlo', () => {
        datos.ordenes = [{ numero: 'GV-100001-200002', estado: 'Pedido recibido', productos: [{ id: 7, cantidad: 1 }] }]
        datos.productos = [{ id: 7, codigo: 'CL007', nombre: 'Cilindro 5 kg', stock: 4, stockCritico: 2 }]
        datos.eliminar.mockClear()
        vi.stubGlobal('confirm', vi.fn(() => true))
        render(<AdminProductosContainer />)
        fireEvent.click(screen.getByText('Eliminar producto'))
        expect(datos.eliminar).not.toHaveBeenCalled()
    })
})
