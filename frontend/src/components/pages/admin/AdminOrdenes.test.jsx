import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminOrdenes from './AdminOrdenes'

const datos = vi.hoisted(() => ({
    ordenes: [{ id: 1, numero: 'GV-706550-630663', cliente: 'Ana Soto', rut: '123456785', etapa: 0, estado: 'En preparación', fecha: '2026-10-27', total: 22000, productos: [] }],
    cambiarEstado: vi.fn(() => true)
}))
vi.mock('../../../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes,
        cambiarEstado: datos.cambiarEstado
    })
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))
vi.mock('../../organisms/DetalleOrden', () => ({
    default: ({
        orden
    }) => <p>Detalle de {orden.numero}</p>
}))

describe('Página de pedidos y estados de despacho', () => {
    // Correcta: La búsqueda y el cambio de estado deben conservar la orden exacta del cliente
    it('Correcta: Filtra, abre el detalle y actualiza la etapa del pedido seleccionado', () => {
        datos.cambiarEstado.mockClear()
        datos.ordenes = [{ id: 1, numero: 'GV-706550-630663', cliente: 'Ana Soto', rut: '123456785', etapa: 0, estado: 'En preparación', fecha: '2026-10-27', total: 22000, productos: [] }]
        render(<MemoryRouter><AdminOrdenes /></MemoryRouter>)
        fireEvent.change(screen.getByPlaceholderText('Buscar por cliente, RUT o número'), { target: { value: 'Ana Soto' } })
        expect(screen.getByText('GV-706550-630663')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Ver detalles' }))
        expect(screen.getByText('Detalle de GV-706550-630663')).toBeInTheDocument()
        expect(screen.getByText('GV-706550-630663').closest('tr').nextElementSibling).toHaveClass('admin-orden-detalle-fila')
        fireEvent.change(screen.getByLabelText('Actualizar estado del pedido'), { target: { value: '2' } })
        expect(datos.cambiarEstado).toHaveBeenCalledWith(1, expect.any(String), 2)
    })

    // Incorrecta: Una orden dañada no debería impedir consultar las compras que siguen siendo legibles
    // Prueba corregida: Separar registros nulos antes de filtrar pedidos o construir la tabla administrativa
    it('Incorrecta: Conserva los pedidos válidos cuando el historial contiene una orden nula', () => {
        datos.ordenes = [null, { id: 1, numero: 'GV-706550-630663', cliente: 'Ana Soto', rut: '123456785', etapa: 0, estado: 'En preparación', fecha: '2026-10-27', total: 22000, productos: [] }]
        expect(() => render(<MemoryRouter><AdminOrdenes /></MemoryRouter>)).not.toThrow()
        expect(screen.getByText('GV-706550-630663')).toBeInTheDocument()
    })
})
