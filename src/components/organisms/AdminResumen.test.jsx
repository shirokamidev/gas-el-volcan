import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminResumen from './AdminResumen'
import AdminDashboardContainer from '../../containers/AdminDashboardContainer'

const datos = vi.hoisted(() => ({ productos: [], ordenes: [] }))

vi.mock('../../context/ProductosContext', () => ({
    useProductos: () => ({ productos: datos.productos })
}))

vi.mock('../../context/OrdenesContext', () => ({
    useOrdenes: () => ({ ordenes: datos.ordenes })
}))

vi.mock('../../services/almacenamientoDatos', async importarOriginal => ({
    ...await importarOriginal(),
    cargarUsuarios: () => [],
    obtenerLimiteCritico: producto => producto.stockCritico
}))

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({ titulo, children }) => (
        <main>
            <h1>{titulo}</h1>
            {children}
        </main>
    )
}))

describe('AdminResumen', () => {
    // Correcta: El resumen presenta los indicadores y alertas recibidos sin modificar los datos
    it('Correcta: Presenta las métricas y los artículos críticos proporcionados', () => {
        render(
            <MemoryRouter>
                <AdminResumen
                    cifras={[{ texto: 'Productos registrados', valor: 14 }]}
                    alertas={[{ id: 1, nombre: 'Regulador', disponibilidad: '2 unidades' }]}
                />
            </MemoryRouter>
        )

        const indicadores = screen.getByRole('region', { name: 'Resumen de inventario' })
        expect(within(indicadores).getByText('14')).toBeInTheDocument()
        expect(screen.getByText('Regulador')).toBeInTheDocument()
        expect(screen.getByText('2 unidades')).toBeInTheDocument()
    })

    // Incorrecta: Un inventario restaurado desde JSON puede contener cantidades numéricas como texto
    // Prueba corregida: Normalizar y validar el stock antes de sumarlo en el container del dashboard
    it('Incorrecta: Suma las existencias numéricas recuperadas sin concatenar cadenas del almacenamiento', () => {
        datos.productos = [
            { id: 1, nombre: 'Cilindro 5 kg', stock: '5', stockCritico: 2 },
            { id: 2, nombre: 'Cilindro 15 kg', stock: '7', stockCritico: 2 }
        ]
        datos.ordenes = []

        render(
            <MemoryRouter>
                <AdminDashboardContainer />
            </MemoryRouter>
        )

        const indicadores = screen.getByRole('region', { name: 'Resumen de inventario' })
        expect(within(indicadores).getByText('12')).toBeInTheDocument()
        expect(within(indicadores).queryByText('057')).not.toBeInTheDocument()
    })
})
