import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminTablaProductos from './AdminTablaProductos'
import AdminProductosContainer from '../../containers/AdminProductosContainer'
import { OrdenesProvider } from '../../context/OrdenesContext'

const inventario = vi.hoisted(() => ({ productos: [] }))

vi.mock('../../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: inventario.productos,
        eliminarProducto: vi.fn()
    })
}))

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({ children }) => <main>{children}</main>
}))

const base = {
    id: 17,
    codigo: 'CL017',
    nombre: 'Cilindro 17',
    categoria: 'Cilindros de Gas',
    precioResidencial: 9500,
    precioComercial: 9000,
    stock: 2,
    stockMostrado: '2 unidades',
    stockEnAlerta: true,
    limiteCritico: 10
}

function mostrar(producto) {
    render(
        <MemoryRouter>
            <AdminTablaProductos
                productos={[producto]}
                buscar=""
                setBuscar={vi.fn()}
                eliminar={vi.fn()}
            />
        </MemoryRouter>
    )
}

describe('AdminTablaProductos', () => {
    // Correcta: Una fila crítica mantiene disponible la edición de inventario
    it('Correcta: Permite abrir la edición de un producto con bajo stock', () => {
        mostrar(base)
        expect(screen.getByRole('link', { name: /Editar Cilindro 17/ })).toHaveAttribute(
            'href', '/admin/productos/editar/17'
        )
        expect(screen.getByText('2 unidades')).toBeInTheDocument()

        // Un producto sin alerta conserva la cantidad normal en su fila
        cleanup()
        mostrar({ ...base, stock: 18, stockMostrado: '18 unidades', stockEnAlerta: false })
        expect(screen.getByText('18 unidades')).toBeInTheDocument()

        // La tabla diferencia las existencias negativas de un producto agotado
        cleanup()
        mostrar({ ...base, stock: -4, stockMostrado: '-4 unidades' })
        expect(screen.getByText('Stock inválido')).toBeInTheDocument()

        // Sin productos, el panel mantiene las acciones de administración disponibles
        cleanup()
        render(
            <MemoryRouter>
                <AdminTablaProductos
                    productos={[]}
                    buscar=""
                    setBuscar={vi.fn()}
                    eliminar={vi.fn()}
                />
            </MemoryRouter>
        )
        expect(screen.getByText('No se encontraron productos.')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'NUEVO PRODUCTO' })).toHaveAttribute(
            'href', '/admin/productos/nuevo'
        )

        // Comprobación adicional: La tabla comunica las búsquedas y las eliminaciones al contenedor
        cleanup()
        const cambiarBusqueda = vi.fn()
        const eliminarProducto = vi.fn()
        render(
            <MemoryRouter>
                <AdminTablaProductos
                    productos={[base]}
                    buscar=""
                    setBuscar={cambiarBusqueda}
                    eliminar={eliminarProducto}
                />
            </MemoryRouter>
        )
        fireEvent.change(screen.getByLabelText('Buscar producto'), {
            target: { value: 'CL017' }
        })
        expect(cambiarBusqueda).toHaveBeenCalledWith('CL017')
        fireEvent.click(screen.getByRole('button', { name: 'Eliminar Cilindro 17' }))
        expect(eliminarProducto).toHaveBeenCalledWith(17, 'Cilindro 17')
    })

    // Incorrecta: Se evalúa la capa que transforma el inventario, no un texto fabricado para la tabla
    // Prueba corregida: Validar y convertir las cantidades a números finitos antes de calcular o mostrar resultados
    it('Incorrecta: No presenta NaN cuando el inventario contiene un stock corrupto', () => {
        inventario.productos = [{ ...base, stock: Number.NaN }]
        render(
            <MemoryRouter>
                <OrdenesProvider>
                    <AdminProductosContainer />
                </OrdenesProvider>
            </MemoryRouter>
        )
        expect(screen.queryByText(/^NaN$/)).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Editar Cilindro 17/ })).toHaveAttribute(
            'href', '/admin/productos/editar/17'
        )
    })
})
