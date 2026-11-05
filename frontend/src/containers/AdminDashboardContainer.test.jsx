import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import AdminDashboardContainer from './AdminDashboardContainer'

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
vi.mock('../services/almacenamientoDatos', async importarOriginal => ({
    ...await importarOriginal(),
    cargarUsuarios: () => [{
        id: 1
    }],
    obtenerLimiteCritico: propiedades => propiedades.stockCritico
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        children
    }) => <main>{children}</main>
}))
vi.mock('../components/organisms/AdminResumen', () => ({ default: ({ cifras, alertas }) => <section>
    <output data-testid="cifras">{JSON.stringify(cifras)}</output>
    <output data-testid="alertas">{JSON.stringify(alertas)}</output>
</section> }))

describe('Indicadores de inventario y despachos del panel', () => {
    // Correcta: Los productos agotados y críticos deben diferenciarse dentro del mismo resumen
    it('Correcta: Concilia existencias, pedidos y alertas de productos agotados', () => {
        datos.productos = [{ id: 1, nombre: 'Gas 5 kg', stock: 0, stockCritico: 3 }, { id: 2, nombre: 'Gas 11 kg', stock: 2, stockCritico: 4 }, { id: 3, nombre: 'Gas 15 kg', stock: 11, stockCritico: 4 }]
        datos.ordenes = [{ numero: 'GV-100' }]
        render(<AdminDashboardContainer />)
        const cifras = JSON.parse(screen.getByTestId('cifras').textContent)
        expect(cifras.find(indicador => indicador.texto === 'Unidades en inventario').valor).toBe(13)
        expect(cifras.find(indicador => indicador.texto === 'Pedidos registrados').valor).toBe(1)
        expect(JSON.parse(screen.getByTestId('alertas').textContent)).toHaveLength(2)
    })

    // Incorrecta: Un dato de stock ilegible no puede convertir todos los KPI de existencias en NaN
    // Prueba corregida: Validar el stock como cantidad numérica no negativa antes de actualizar compras o inventario
    it('Incorrecta: Omite stocks dañados al calcular el total de inventario', () => {
        datos.productos = [{ id: 1, nombre: 'Gas 5 kg', stock: NaN, stockCritico: 3 }]
        datos.ordenes = []
        render(<AdminDashboardContainer />)
        const cifras = JSON.parse(screen.getByTestId('cifras').textContent)
        expect(cifras.find(indicador => indicador.texto === 'Unidades en inventario').valor).toBe(0)
    })
})
