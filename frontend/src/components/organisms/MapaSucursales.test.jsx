import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import MapaSucursales from './MapaSucursales'

const funciones = vi.hoisted(() => ({
    detener: vi.fn(), invalidar: vi.fn(), cerrar: vi.fn(),
    mover: vi.fn(), moverZona: vi.fn()
}))

vi.mock('react-leaflet', () => ({
    MapContainer: ({ children }) => <section aria-label="Mapa simulado">{children}</section>,
    TileLayer: () => null,
    Tooltip: ({ children }) => <span>{children}</span>,
    Popup: ({ children }) => <span>{children}</span>,
    CircleMarker: ({ center, children, eventHandlers }) => <button
        type="button"
        aria-label={`Marcador ${center.join(',')}`}
        onClick={() => eventHandlers.click({ target: { closeTooltip: () => {} } })}
    >{children}</button>,
    useMap: () => ({
        stop: funciones.detener,
        invalidateSize: funciones.invalidar,
        closePopup: funciones.cerrar,
        flyTo: funciones.mover,
        flyToBounds: funciones.moverZona,
        distance: () => 100,
        getCenter: () => [-36, -72],
        getZoom: () => 10,
        once: vi.fn(),
        off: vi.fn()
    })
}))

const norte = { id: 'a', nombre: 'Sucursal Centro Chillán', region: 'Región de Ñuble', zonaId: 10, posicion: [-36.6, -72.1], referencia: 'Av. Libertad 321' }
const sur = { id: 'b', nombre: 'Sucursal Bulnes', region: 'Región de Ñuble', zonaId: 10, posicion: [-36.7, -72.2], referencia: 'Av. O’Higgins 715' }
const inicial = {
    regionSeleccionada: 'Región de Ñuble', zonaSeleccionada: null, puntoSeleccionado: null,
    versionSeleccion: 1, puntosVisibles: [norte, sur], puntosVolcan: [norte, sur],
    zonasVolcan: [], centroMapaVolcan: [-36.6, -72.1]
}

describe('Mapa de puntos de atención y selección geográfica', () => {
    // Correcta: El mapa encuadra las sucursales de la región y comunica el punto elegido
    it('Correcta: Centra la región y permite seleccionar un marcador sin utilizar la red', () => {
        const seleccionar = vi.fn()
        funciones.moverZona.mockClear()
        funciones.mover.mockClear()
        const { rerender } = render(<MapaSucursales {...inicial} onSeleccionarPunto={seleccionar} />)
        expect(funciones.moverZona).toHaveBeenCalled()
        rerender(<MapaSucursales {...inicial} zonaSeleccionada={10}
            zonasVolcan={[{ id: 10, posicionReferencia: [-36.6, -72.1], zoom: 12 }]}
            onSeleccionarPunto={seleccionar} />)
        expect(funciones.mover).toHaveBeenCalledWith([-36.6, -72.1], 12, { duration: 0.8 })
        rerender(<MapaSucursales {...inicial} puntoSeleccionado="a" onSeleccionarPunto={seleccionar} />)
        expect(funciones.mover).toHaveBeenCalledWith(norte.posicion, 13, { duration: 1.25 })
        fireEvent.click(screen.getByRole('button', { name: 'Marcador -36.6,-72.1' }))
        expect(seleccionar).toHaveBeenCalledWith(norte)
        expect(screen.getAllByText('Sucursal Bulnes').length).toBeGreaterThan(0)

        // Una sola sucursal de la región debe centrar el mapa sobre ese punto
        rerender(<MapaSucursales {...inicial}
            puntosVolcan={[norte]}
            puntosVisibles={[norte]}
            onSeleccionarPunto={seleccionar} />)
        expect(funciones.mover).toHaveBeenLastCalledWith(norte.posicion, 12, { duration: 1.25 })

        // Sin selección regional se recupera el encuadre general de atención
        rerender(<MapaSucursales {...inicial}
            regionSeleccionada={null}
            puntosVolcan={[norte]}
            puntosVisibles={[norte]}
            onSeleccionarPunto={seleccionar} />)
        expect(funciones.mover).toHaveBeenLastCalledWith(inicial.centroMapaVolcan, 10, { duration: 1.25 })

        // Si la región no contiene sucursales, se conserva la vista general del mapa
        rerender(<MapaSucursales {...inicial}
            regionSeleccionada="Región del Biobío"
            puntoSeleccionado={null}
            zonaSeleccionada={null}
            puntosVolcan={[norte]}
            puntosVisibles={[]}
            onSeleccionarPunto={seleccionar} />)
        expect(funciones.mover).toHaveBeenLastCalledWith(inicial.centroMapaVolcan, 10, { duration: 1.25 })
    })

    // Incorrecta: No se debe entregar a Leaflet una coordenada ilegible recuperada del almacenamiento
    // Prueba corregida: Rechazar coordenadas no numéricas antes de entregarlas al componente del mapa
    it('Incorrecta: Descarta coordenadas no numéricas y mantiene los otros puntos del mapa', () => {
        const corrupto = { ...norte, id: 'c', posicion: [NaN, -72.1] }
        render(<MapaSucursales {...inicial} puntosVisibles={[corrupto, sur]} onSeleccionarPunto={vi.fn()} />)
        expect(screen.queryByRole('button', { name: /Marcador NaN/i })).not.toBeInTheDocument()
        expect(screen.getAllByText('Sucursal Bulnes').length).toBeGreaterThan(0)
    })
})
