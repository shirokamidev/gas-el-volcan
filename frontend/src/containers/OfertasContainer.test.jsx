import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import OfertasContainer from './OfertasContainer'

const datos = vi.hoisted(() => ({ productos: [] }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../services/ofertasApi', () => ({
    default: [{
        productoId: 4
    }, {
        productoId: 7
    }]
}))
vi.mock('../components/organisms/OfertasContenido', () => ({
    default: ({
        disponibles
    }) => <p>Ofertas visibles: {disponibles.map(item => item.nombre).join(', ')}</p>
}))

describe('Selección de promociones desde el inventario', () => {
    // Correcta: La oferta referencia el inventario vigente y omite productos ya eliminados
    it('Correcta: Conserva solamente las promociones con productos existentes', () => {
        datos.productos = [{ id: 4, nombre: 'Cilindro 5 kg' }]
        render(<OfertasContainer />)
        expect(screen.getByText('Ofertas visibles: Cilindro 5 kg')).toBeInTheDocument()
    })

    // Incorrecta: Un registro incompleto no debe interrumpir el resto de promociones válidas
    // Prueba corregida: Validar existencias y cantidades antes de permitir una operación de compra o administración
    it('Incorrecta: Ignora artículos nulos recuperados desde el inventario', () => {
        datos.productos = [null, { id: 7, nombre: 'Cilindro 15 kg' }]
        render(<OfertasContainer />)
        expect(screen.getByText('Ofertas visibles: Cilindro 15 kg')).toBeInTheDocument()
    })
})
