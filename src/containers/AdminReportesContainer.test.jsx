import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminReportesContainer from './AdminReportesContainer'

const datos = vi.hoisted(() => ({ productos: [], ordenes: [] }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../services/almacenamientoDatos', () => ({
    cargarUsuarios: () => [],
    obtenerLimiteCritico: item => item.stockCritico || 0
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        titulo,
        children
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

const producto = { id: 1, codigo: 'CL001', nombre: 'Cilindro 5 kg', stock: 10, stockCritico: 5, precioResidencial: 15000 }

describe('Consolidación de indicadores administrativos', () => {
    // Correcta: Los indicadores toman los valores del inventario y no cifras predefinidas
    it('Correcta: Calcula unidades y pedidos a partir de los registros actuales', () => {
        datos.productos = [producto, { ...producto, id: 2, codigo: 'CL002', nombre: 'Cilindro 11 kg', stock: 4 }]
        datos.ordenes = [{ numero: 'GV-883186-571906', total: 17500 }]
        render(<MemoryRouter><AdminReportesContainer /></MemoryRouter>)
        expect(screen.getByText('14')).toBeInTheDocument()
        expect(screen.getAllByText('1').length).toBeGreaterThan(0)
        URL.createObjectURL = vi.fn(() => 'blob:reporte-volcan')
        URL.revokeObjectURL = vi.fn()
        const abrirEnlace = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
        window.print = vi.fn()
        fireEvent.click(screen.getByRole('button', { name: /EXPORTAR CSV/i }))
        expect(URL.createObjectURL).toHaveBeenCalledTimes(1)
        expect(abrirEnlace).toHaveBeenCalledTimes(1)
        expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:reporte-volcan')
        fireEvent.click(screen.getByRole('button', { name: /IMPRIMIR/i }))
        expect(window.print).toHaveBeenCalledTimes(1)
        abrirEnlace.mockRestore()
    })

    // Incorrecta: El stock corrupto no puede transformarse en un valor monetario o unidad NaN
    // Prueba corregida: Validar cantidades enteras no negativas y aislar las líneas corruptas durante la recuperación
    it('Incorrecta: Aísla cantidades ilegibles antes de elaborar el reporte general', () => {
        datos.productos = [{ ...producto, stock: 'sin datos' }]
        datos.ordenes = []
        render(<MemoryRouter><AdminReportesContainer /></MemoryRouter>)
        expect(screen.queryByText('NaN')).not.toBeInTheDocument()
    })
})
