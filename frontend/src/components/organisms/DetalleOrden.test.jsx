import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DetalleOrden from './DetalleOrden'

vi.mock('./MapaPedido', () => ({
    default: () => <p>Mapa simulado</p>
}))

const orden = {
    numero: 'GV-443921-590624', fecha: '2026-10-27T10:00:00', estado: 'Entregado', etapa: 3,
    cliente: 'Ana Soto', direccion: 'Calle Volcán 125', comuna: 'Chillán', medioPago: 'Pago al recibir',
    productos: [{ id: 1, nombre: 'Cilindro 15 kg', precio: 25000, cantidad: 2 }],
    subtotal: 50000, descuento: 0, costoDespacho: 2500, total: 52500
}

describe('Información y seguimiento de una orden', () => {
    // Correcta: El cliente ve su folio, productos y confirmación final de la entrega
    it('Correcta: Presenta la compra entregada sin iniciar seguimiento de mapa', () => {
        render(<MemoryRouter><DetalleOrden orden={orden} /></MemoryRouter>)
        expect(screen.getByText('GV-443921-590624')).toBeInTheDocument()
        expect(screen.getByText('Calle Volcán 125, Chillán')).toBeInTheDocument()
        expect(screen.getByText('¡Tu pedido fue entregado!')).toBeInTheDocument()
        expect(screen.queryByText('Mapa simulado')).not.toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={orden} mostrarAvisoComprobante /></MemoryRouter>)
        expect(screen.getByText('¿Quieres revisar tu boleta?')).toBeInTheDocument()

        // Cada etapa muestra su seguimiento sin modificar el pedido original
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'Pedido recibido', etapa: 0 }} /></MemoryRouter>)
        expect(screen.getByText('¡Pedido recibido!')).toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, comuna: 'Chillán', region: 'Región de Ñuble', estado: 'Pedido recibido', etapa: 0 }} mostrarAvisoComprobante /></MemoryRouter>)
        expect(screen.getByText('Calle Volcán 125, Chillán')).toBeInTheDocument()
        expect(screen.queryByText('¿Quieres revisar tu boleta?')).not.toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'Preparando pedido', etapa: 1 }} mostrarAvisoComprobante /></MemoryRouter>)
        expect(screen.queryByText('¿Quieres revisar tu boleta?')).not.toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'Preparando pedido', etapa: 1 }} /></MemoryRouter>)
        expect(screen.getByText('Estamos preparando tu pedido')).toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'En camino', etapa: 2 }} /></MemoryRouter>)
        expect(screen.getByText('Mapa simulado')).toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'En camino', etapa: 2 }} mostrarAvisoComprobante /></MemoryRouter>)
        expect(screen.queryByText('¿Quieres revisar tu boleta?')).not.toBeInTheDocument()
        cleanup()
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, estado: 'En camino', etapa: 2 }} mostrarMapa={false} /></MemoryRouter>)
        expect(screen.queryByText('Mapa simulado')).not.toBeInTheDocument()
    })

    // Incorrecta: Una orden antigua con productos perdidos no debe impedir consultar el comprobante
    // Prueba corregida: Comprobar el tipo de cada registro y descartar los elementos dañados antes de mostrarlos
    it('Incorrecta: Mantiene visible el pedido cuando su lista de productos está dañada', () => {
        render(<MemoryRouter><DetalleOrden orden={{ ...orden, productos: null }} /></MemoryRouter>)
        expect(screen.getByText('GV-443921-590624')).toBeInTheDocument()
    })
})
