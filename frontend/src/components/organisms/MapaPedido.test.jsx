import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

const ruta = vi.hoisted(() => ({ solicitar: vi.fn() }))
const mapa = vi.hoisted(() => ({
    lineas: [], marcadores: [], circulos: [], centros: [], limites: [],
    invalidateSize: vi.fn()
}))

vi.mock('../../services/recorridosApi', () => ({
    duracionRecorrido: 300000,
    obtenerExtremosRecorrido: () => ({
        origen: [-36.6, -72.1], destino: [-36.61, -72.09], nombrePunto: 'Sucursal central'
    }),
    solicitarRutaPorCalles: ruta.solicitar
}))
vi.mock('leaflet', () => ({
    default: {
        divIcon: () => ({})
    }
}))
vi.mock('react-leaflet', () => ({
    MapContainer: ({ center, children }) => {
        mapa.centros.push(center)
        return <div>{children}</div>
    },
    TileLayer: () => null,
    Polyline: ({ positions }) => {
        mapa.lineas.push(positions)
        return null
    },
    CircleMarker: ({ center }) => {
        mapa.circulos.push(center)
        return null
    },
    Marker: ({ position }) => {
        mapa.marcadores.push(position)
        return null
    },
    Tooltip: ({ children }) => <span>{children}</span>,
    useMap: () => ({
        invalidateSize: mapa.invalidateSize,
        fitBounds: (positions) => mapa.limites.push(positions)
    })
}))

import MapaPedido from './MapaPedido'

const orden = {
    numero: 'GV-549479-395906', comuna: 'Chillán', region: 'Región de Ñuble',
    inicioRecorrido: Date.now(), vehiculo: 'LKTR-42'
}

function coordenadasValidas(posiciones) {
    return Array.isArray(posiciones) && posiciones.every(punto => {
        return Array.isArray(punto) && punto.length === 2 && punto.every(Number.isFinite)
    })
}

describe('MapaPedido sin llamadas reales a internet', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mapa.lineas.length = 0
        mapa.marcadores.length = 0
        mapa.circulos.length = 0
        mapa.centros.length = 0
        mapa.limites.length = 0
    })

    // Correcta: Muestra la carga y después una ruta recibida por un servicio simulado
    it('Correcta: Muestra la carga y después una ruta recibida por un servicio simulado', async () => {
        ruta.solicitar.mockResolvedValueOnce([[-36.6, -72.1], [-36.61, -72.09]])
        render(<MapaPedido orden={orden} />)
        expect(screen.getByRole('status')).toHaveTextContent('Calculando trayecto por calles')
        expect(screen.getByText('LKTR-42')).toBeInTheDocument()
        expect(await screen.findByLabelText('Mapa de desplazamiento por calles')).toBeInTheDocument()
        expect(ruta.solicitar).toHaveBeenCalledTimes(1)

        // La caída del servicio de calles muestra un aviso sin inventar el recorrido
        cleanup()
        ruta.solicitar.mockRejectedValueOnce(new Error('Error de conexión'))
        render(<MapaPedido orden={orden} />)
        expect(await screen.findByText(/No se pudo consultar una ruta por calles/)).toBeInTheDocument()
        expect(screen.queryByLabelText('Mapa de desplazamiento por calles')).not.toBeInTheDocument()

        // Una solicitud cancelada no debe anunciar un error del servidor
        cleanup()
        const cancelacion = new Error('Solicitud cancelada')
        cancelacion.name = 'AbortError'
        ruta.solicitar.mockRejectedValueOnce(cancelacion)
        render(<MapaPedido orden={orden} />)
        await screen.findByRole('status')
        expect(screen.queryByText(/No se pudo consultar una ruta por calles/)).not.toBeInTheDocument()

        // Sin patente ni hora de salida, el panel sigue presentando la ruta sin inventar datos.
        cleanup()
        ruta.solicitar.mockResolvedValueOnce([[-36.6, -72.1], [-36.61, -72.09]])
        render(<MapaPedido orden={{ ...orden, vehiculo: '', inicioRecorrido: 0 }} />)
        expect(await screen.findByLabelText('Mapa de desplazamiento por calles')).toBeInTheDocument()
        expect(screen.queryByText('Patente del vehículo:')).not.toBeInTheDocument()
        expect(mapa.lineas.length).toBeGreaterThan(0)
    })

    // Una respuesta HTTP satisfactoria puede contener geometría corrupta
    // Incorrecta: Se inspeccionan los argumentos efectivamente enviados a Leaflet, no su contenedor
    // Prueba corregida: Filtrar o rechazar rutas inválidas antes de dibujar o calcular límites
    it('Incorrecta: Nunca envía coordenadas no finitas a Leaflet al recibir una ruta corrupta', async () => {
        ruta.solicitar.mockResolvedValueOnce([[-36.6, -72.1], [Number.NaN, -72.09]])
        render(<MapaPedido orden={orden} />)
        await screen.findByLabelText('Mapa de desplazamiento por calles')
        expect(ruta.solicitar).toHaveBeenCalledTimes(1)
        expect(mapa.lineas.every(coordenadasValidas)).toBe(true)
        expect(mapa.centros.every(punto => Array.isArray(punto) && punto.every(Number.isFinite))).toBe(true)
        expect(mapa.marcadores.every(punto => Array.isArray(punto) && punto.every(Number.isFinite))).toBe(true)
        expect(mapa.circulos.every(punto => Array.isArray(punto) && punto.every(Number.isFinite))).toBe(true)
        expect(mapa.limites.every(coordenadasValidas)).toBe(true)
    })
})
