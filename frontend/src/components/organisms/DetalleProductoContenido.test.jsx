import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DetalleProductoContenido from './DetalleProductoContenido'

const producto = { id: 100, codigo: 'CL100', nombre: 'Cilindro de 15 kg', descripcion: 'Uso doméstico', imagen: '/gas.jpg', categoria: 'cilindros', stock: 2, precioResidencial: 25000, precioComercial: 24000 }
const props = { nombreCategoria: 'Cilindros de Gas', rutaCategoria: '/productos?categoria=cilindros', stockBajo: true, precioResidencialFormateado: '25.000', precioComercialFormateado: '24.000', productosRelacionados: [], TarjetaProducto: () => <p>Relacionado</p>, cantidad: 1, restar: vi.fn(), sumar: vi.fn(), handleAgregar: vi.fn() }

describe('Detalle y disponibilidad del catálogo', () => {
    // Correcta: La alerta de últimas unidades conserva el botón de compra para stock positivo
    it('Correcta: Comunica las últimas unidades y el código del producto consultado', () => {
        render(<MemoryRouter><DetalleProductoContenido {...props} producto={producto} /></MemoryRouter>)
        expect(screen.getByText('¡Últimas 2 unidades!')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'AGREGAR AL CARRITO' })).toBeEnabled()
        expect(screen.getAllByRole('listitem').some(item => item.textContent.includes('CL100'))).toBe(true)

        // Un producto agotado mantiene la ficha, pero deshabilita su compra
        cleanup()
        render(<MemoryRouter><DetalleProductoContenido
            {...props}
            stockBajo={false}
            producto={{ ...producto, stock: 0, tipo: 'Cilindro recargable' }}
            productosRelacionados={[{ ...producto, id: 101, nombre: 'Cilindro alternativo' }]}
        /></MemoryRouter>)
        expect(screen.getByText('Sin stock disponible')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'AGREGAR AL CARRITO' })).toBeDisabled()
        expect(screen.getByText(/Cilindro recargable/)).toBeInTheDocument()
        expect(screen.getByText('Relacionado')).toBeInTheDocument()

        // Sin una ficha válida se ofrece volver al catálogo, sin mostrar precios inventados
        cleanup()
        render(<MemoryRouter><DetalleProductoContenido {...props} producto={null} /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Producto no encontrado' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'VER PRODUCTOS' })).toHaveAttribute('href', '/productos')

        // Cuando el inventario es suficiente se muestra la cantidad disponible
        cleanup()
        render(<MemoryRouter><DetalleProductoContenido
            {...props}
            producto={{ ...producto, stock: 12 }}
            stockBajo={false}
        /></MemoryRouter>)
        expect(screen.getByText('Disponibles: 12 unidades')).toBeInTheDocument()

        // Un artículo con descuento muestra el precio anterior junto a la oferta
        cleanup()
        render(<MemoryRouter><DetalleProductoContenido
            {...props}
            producto={{ ...producto, id: 2, stock: 6 }}
            stockBajo={false}
        /></MemoryRouter>)
        expect(screen.getByText(/Oferta 10%/)).toBeInTheDocument()
        expect(screen.getByText('Disponibles: 6 unidades')).toBeInTheDocument()
    })

    // Incorrecta: La ausencia de inventario verificable debe impedir reservar una cantidad de gas
    // Prueba corregida: Validar el stock como cantidad numérica no negativa antes de actualizar compras o inventario
    it('Incorrecta: Deshabilita la compra cuando no existe un stock numérico confiable', () => {
        render(<MemoryRouter><DetalleProductoContenido {...props} producto={{ ...producto, stock: undefined }} /></MemoryRouter>)
        expect(screen.getByRole('button', { name: 'AGREGAR AL CARRITO' })).toBeDisabled()
    })
})
