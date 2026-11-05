import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminCriticosContainer from './AdminCriticosContainer'

const estado = vi.hoisted(() => ({ productos: [] }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: estado.productos
    })
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        titulo,
        children
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

describe('Control de stock crítico en administración', () => {
    // Correcta: Una alerta incluye el valor de su límite y un acceso a la ficha correspondiente
    it('Correcta: Solo muestra los productos que alcanzaron su límite de inventario', () => {
        estado.productos = [
            { id: 1, codigo: 'PR001', nombre: 'Cilindro crítico', stock: 4, stockCritico: 4 },
            { id: 2, codigo: 'PR002', nombre: 'Cilindro estable', stock: 8, stockCritico: 3 }
        ]
        render(<MemoryRouter><AdminCriticosContainer /></MemoryRouter>)
        expect(screen.getByText('Cilindro crítico')).toBeInTheDocument()
        expect(screen.queryByText('Cilindro estable')).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Editar Cilindro crítico' })).toHaveAttribute('href', '/admin/productos/editar/1')

        // Sin alertas pendientes, la administración informa que el inventario está estable
        cleanup()
        estado.productos = [
            { id: 2, codigo: 'PR002', nombre: 'Cilindro estable', stock: 8, stockCritico: 3 }
        ]
        render(<MemoryRouter><AdminCriticosContainer /></MemoryRouter>)
        expect(screen.getByText('Todos los productos se encuentran sobre su límite crítico.')).toBeInTheDocument()
    })

    // Incorrecta: Un dato nulo no debería impedir advertir sobre otros productos críticos
    // Prueba corregida: Comprobar el tipo de cada registro y descartar los elementos dañados antes de mostrarlos
    it('Incorrecta: Aísla registros dañados sin perder las alertas válidas', () => {
        estado.productos = [null, { id: 1, codigo: 'PR001', nombre: 'Cilindro crítico', stock: 0, stockCritico: 4 }]
        render(<MemoryRouter><AdminCriticosContainer /></MemoryRouter>)
        expect(screen.getByText('Cilindro crítico')).toBeInTheDocument()
    })
})
