import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import MapaSucursalesContainer from './MapaSucursalesContainer'
import { puntosVolcan } from '../services/sucursalesApi'

vi.mock('../components/organisms/MapaSucursales', () => ({
    default: propiedades => <output data-testid="puntos">{JSON.stringify(propiedades.puntosVisibles)}</output>
}))

describe('Selección de sucursales por región', () => {
    // Correcta: Filtrar una región no debe mezclar sus locales con los de otras regiones
    it('Correcta: Envía al mapa únicamente los puntos de la región seleccionada', () => {
        const region = puntosVolcan[0].region
        render(<MapaSucursalesContainer regionSeleccionada={region} />)
        const visibles = JSON.parse(screen.getByTestId('puntos').textContent)
        expect(visibles.length).toBeGreaterThan(0)
        expect(visibles.every(punto => punto.region === region)).toBe(true)

        // Comprobación adicional: Sin una región seleccionada se muestran todos los puntos de atención
        cleanup()
        render(<MapaSucursalesContainer regionSeleccionada={null} />)
        const todosLosPuntos = JSON.parse(screen.getByTestId('puntos').textContent)
        expect(todosLosPuntos).toHaveLength(puntosVolcan.length)
    })

    // Incorrecta: Los nombres visibles de regiones deben reconocer formatos persistidos con tildes
    // Prueba corregida: Convertir el nombre visible de la región a su identificador antes de filtrar los puntos
    it('Incorrecta: Reconoce el nombre regional escrito como aparece en la interfaz', () => {
        render(<MapaSucursalesContainer regionSeleccionada="Ñuble" />)
        expect(JSON.parse(screen.getByTestId('puntos').textContent).length).toBeGreaterThan(0)
    })
})
