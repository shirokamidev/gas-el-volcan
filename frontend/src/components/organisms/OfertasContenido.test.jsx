import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import OfertasContenido from './OfertasContenido'

function TarjetaProducto({ producto }) {
    return <p>Producto en oferta: {producto.nombre}</p>
}

describe('Presentación de ofertas disponibles', () => {
    // Correcta: Cada tarjeta conserva la identidad de su producto aunque cambie la grilla
    it('Correcta: Muestra cada oferta mediante la tarjeta recibida por propiedades', () => {
        render(<OfertasContenido disponibles={[{ id: 1, nombre: 'Cilindro 5 kg' }, { id: 2, nombre: 'Cilindro 15 kg' }]} TarjetaProducto={TarjetaProducto} />)
        expect(screen.getByText('Producto en oferta: Cilindro 5 kg')).toBeInTheDocument()
        expect(screen.getByText('Producto en oferta: Cilindro 15 kg')).toBeInTheDocument()
    })

    // Incorrecta: Un producto eliminado del inventario no debe derribar el listado de promociones válidas
    // Prueba corregida: Validar los datos recuperados y separar las entradas dañadas sin interrumpir las válidas
    it('Incorrecta: Omite referencias corruptas y conserva los productos en oferta', () => {
        render(<OfertasContenido disponibles={[{ id: 2, nombre: 'Cilindro 15 kg' }, null]} TarjetaProducto={TarjetaProducto} />)
        expect(screen.getByText('Producto en oferta: Cilindro 15 kg')).toBeInTheDocument()
    })
})
