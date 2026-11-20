import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminDashboard from './AdminDashboard'

const datos = vi.hoisted(() => ({ productos: [], ordenes: [] }))
vi.mock('../../../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../../../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../../../services/almacenamientoDatos', async importarOriginal => ({
    ...await importarOriginal(),
    cargarUsuarios: () => [{
        id: 1
    }],
    obtenerLimiteCritico: propiedades => propiedades.stockCritico
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

describe('Página administrativa e indicadores de inventario', () => {
    // Correcta: El panel debe conciliar pedidos y artículos críticos sin ocultar productos agotados
    it('Correcta: Presenta cifras coherentes y separa productos críticos de los agotados', () => {
        datos.productos = [
            { id: 1, nombre: 'Gas 5 kg', stock: 0, stockCritico: 2 },
            { id: 2, nombre: 'Gas 11 kg', stock: 2, stockCritico: 3 },
            { id: 3, nombre: 'Gas 45 kg', stock: 8, stockCritico: 2 }
        ]
        datos.ordenes = [{ numero: 'GV-100' }]
        render(<MemoryRouter><AdminDashboard /></MemoryRouter>)
        expect(screen.getByText('Unidades en inventario').closest('article')).toHaveTextContent('10')
        expect(screen.getByText('Pedidos registrados').closest('article')).toHaveTextContent('1')
        expect(screen.getByText('Productos sin stock').closest('article')).toHaveTextContent('1')
        expect(screen.getByText('Gas 5 kg')).toBeInTheDocument()
        expect(screen.getByText('Gas 11 kg')).toBeInTheDocument()
        expect(screen.queryByText('Gas 45 kg')).not.toBeInTheDocument()
    })

    // Incorrecta: Un stock guardado como texto no debe alterar las sumas del tablero
    // Prueba corregida: Convertir las existencias a números válidos antes de calcular los indicadores
    it('Incorrecta: No concatena textos almacenados al sumar las unidades del inventario', () => {
        datos.productos = [
            { id: 1, nombre: 'Gas 5 kg', stock: 4, stockCritico: 2 },
            { id: 2, nombre: 'Gas 11 kg', stock: '7', stockCritico: 2 }
        ]
        datos.ordenes = []
        render(<MemoryRouter><AdminDashboard /></MemoryRouter>)
        expect(screen.getByText('Unidades en inventario').closest('article')).toHaveTextContent('11')
    })
})
