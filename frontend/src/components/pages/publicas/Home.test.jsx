import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import Home from './Home'

const datos = vi.hoisted(() => ({ productos: [] }))
vi.mock('../../../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../../../containers/TarjetaProductoContainer', () => ({
    default: ({
        producto
    }) => <p>{producto.nombre}</p>
}))
vi.mock('../../molecules/BuscadorSucursales', () => ({
    default: propiedades => (
        <section>
            <button onClick={() => propiedades.onCambiarBusqueda('Chillán')}>
                Buscar Chillán
            </button>
            <button onClick={() => propiedades.onCambiarBusqueda('localidad-inexistente-1234')}>
                Buscar localidad inexistente
            </button>
            <button onClick={propiedades.buscarSucursal}>Consultar punto</button>
        </section>
    )
}))

// Permite comprobar el destino de la búsqueda sin depender de otras páginas
function DestinoSucursales() {
    const ubicacion = useLocation()
    return <p data-testid="destino-sucursal">Directorio de sucursales {ubicacion.hash}</p>
}

describe('Portada, productos destacados y puntos de distribución', () => {
    // Correcta: La búsqueda rápida debe entrar al directorio sin ocultar los productos destacados
    it('Correcta: Presenta los productos iniciales y permite buscar una comuna atendida', () => {
        datos.productos = [{ id: 1, nombre: 'Cilindro 5 kg' }, { id: 2, nombre: 'Cilindro 11 kg' }]
        const anchoAnterior = window.innerWidth
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1280 })
        render(
            <MemoryRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sucursales" element={<DestinoSucursales />} />
                </Routes>
            </MemoryRouter>
        )
        expect(screen.getByText('Cilindro 5 kg')).toBeInTheDocument()
        fireEvent.click(screen.getByText('Buscar Chillán'))
        fireEvent.click(screen.getByText('Consultar punto'))
        expect(screen.getByTestId('destino-sucursal')).toHaveTextContent('#seccion-mapa-directorio')

        // La portada abre directamente el detalle en celular y tableta
        cleanup()
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 375 })
        render(
            <MemoryRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sucursales" element={<DestinoSucursales />} />
                </Routes>
            </MemoryRouter>
        )
        fireEvent.click(screen.getByText('Buscar Chillán'))
        fireEvent.click(screen.getByText('Consultar punto'))
        expect(screen.getByTestId('destino-sucursal')).toHaveTextContent('#detalle-sucursal')
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: anchoAnterior })

        // La portada no debe navegar cuando la búsqueda está vacía o fuera de cobertura
        cleanup()
        const informar = vi.spyOn(window, 'alert').mockImplementation(() => {})
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        )
        fireEvent.click(screen.getByText('Consultar punto'))
        expect(informar).toHaveBeenCalledWith(
            'Por favor ingresa una comuna o zona para buscar.'
        )
        fireEvent.click(screen.getByText('Buscar localidad inexistente'))
        fireEvent.click(screen.getByText('Consultar punto'))
        expect(informar).toHaveBeenCalledWith(
            'Actualmente no contamos con Punto Volcán para esta búsqueda.'
        )
        expect(screen.getByText('Cilindro 5 kg')).toBeInTheDocument()
        informar.mockRestore()
    })

    // Incorrecta: Un producto dañado en el almacenamiento no debería impedir mostrar las fichas válidas
    // Prueba corregida: Omitir los registros nulos y continuar el recorrido con los datos válidos
    it('Incorrecta: Descarta productos nulos sin interrumpir la carga de la portada', () => {
        datos.productos = [null, { id: 9, nombre: 'Cilindro 45 kg' }]
        render(<MemoryRouter><Home /></MemoryRouter>)
        expect(screen.getByText('Cilindro 45 kg')).toBeInTheDocument()
    })
})
