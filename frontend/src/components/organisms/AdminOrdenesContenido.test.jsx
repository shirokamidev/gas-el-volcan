import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminOrdenesContenido from './AdminOrdenesContenido'

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({
        titulo,
        children
    }) => <main><h1>{titulo}</h1>{children}</main>
}))
vi.mock('./DetalleOrden', () => ({
    default: ({
        orden
    }) => <p>Detalle de {orden.numero}</p>
}))

const orden = { numero: 'GV-684219-572361', cliente: 'Ana Soto', fecha: '2026-10-27', total: 25000, estado: 'Recibido', etapa: 0 }
const acciones = { setBusqueda: vi.fn(), alternarSeleccion: vi.fn(), textoDetalle: vi.fn(() => 'Ver detalles'), actualizar: vi.fn() }

describe('Tabla de órdenes y acciones de despacho', () => {
    // Correcta: Cada fila permite consultar su comprobante sin confundir el folio del pedido
    it('Correcta: Distingue el pedido y conserva el enlace a su comprobante', async () => {
        render(<MemoryRouter><AdminOrdenesContenido ordenes={[orden]} filtradas={[orden]} busqueda="" seleccion="" mensaje="" {...acciones} /></MemoryRouter>)
        expect(screen.getByRole('link', { name: /Ver boleta/ })).toHaveAttribute('href', '/admin/pedidos/GV-684219-572361/boleta')
        await userEvent.click(screen.getByRole('button', { name: 'Ver detalles' }))
        expect(acciones.alternarSeleccion).toHaveBeenCalledWith('GV-684219-572361')
    })

    // Incorrecta: Un total no finito no puede presentarse como valor monetario de un pedido real
    // Prueba corregida: Validar y convertir las cantidades a números finitos antes de calcular o mostrar resultados
    it('Incorrecta: No muestra importes NaN al consultar una orden corrupta', () => {
        render(<MemoryRouter><AdminOrdenesContenido ordenes={[orden]} filtradas={[{ ...orden, total: Number.NaN }]} busqueda="" seleccion="" mensaje="" {...acciones} /></MemoryRouter>)
        expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
    })
})
