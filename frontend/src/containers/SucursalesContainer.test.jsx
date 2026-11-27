import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import SucursalesContainer from './SucursalesContainer'
import { puntosVolcan } from '../services/sucursalesApi'

vi.mock('./MapaSucursalesContainer', () => ({
    default: () => <p>Mapa de sucursales</p>
}))
vi.mock('../components/organisms/SucursalesContenido', () => ({ default: propiedades => <section>
    <output data-testid="region">{propiedades.region}</output><output data-testid="comuna">{propiedades.comuna}</output>
    <output data-testid="zona">{propiedades.zonaSeleccionada || 'ninguna'}</output>
    <output data-testid="punto">{propiedades.puntoSeleccionado || 'ninguno'}</output>
    <button onClick={() => propiedades.seleccionarPunto(puntosVolcan[0])}>Seleccionar punto</button>
    <button onClick={() => propiedades.cambiarRegion('Región del Biobío')}>Elegir Biobío</button>
    <button onClick={propiedades.regresarListado}>Volver a zonas</button>
    <button onClick={() => propiedades.cambiarComuna({ target: { value: puntosVolcan[0].comuna } })}>Cambiar comuna</button>
    <button onClick={() => propiedades.cambiarRegion(puntosVolcan[0].region)}>Región del punto</button>
    <button onClick={() => propiedades.buscarZona({ preventDefault() {} })}>Buscar zona</button>
    <button onClick={() => propiedades.seleccionarZona(puntosVolcan[0].zonaId)}>Abrir zona</button>
</section> }))

describe('Selección sincronizada de sucursales y zonas de atención', () => {
    // Correcta: Elegir un punto concreto debe actualizar región, comuna y zona simultáneamente
    it('Correcta: Sincroniza el mapa con las opciones y limpia los filtros al cambiar región', () => {
        const cambiarAncla = vi.fn()
        render(<SucursalesContainer cambiarAncla={cambiarAncla} />)
        fireEvent.click(screen.getByText('Seleccionar punto'))
        expect(cambiarAncla).toHaveBeenCalledWith('#seccion-mapa-directorio')
        expect(screen.getByTestId('region')).toHaveTextContent(puntosVolcan[0].region)
        expect(screen.getByTestId('comuna')).toHaveTextContent(puntosVolcan[0].comuna)
        fireEvent.click(screen.getByText('Elegir Biobío'))
        expect(screen.getByTestId('comuna')).toHaveTextContent('')
        expect(screen.getByTestId('punto')).toHaveTextContent('ninguno')
        fireEvent.click(screen.getByText('Región del punto'))
        fireEvent.click(screen.getByText('Cambiar comuna'))
        expect(screen.getByTestId('comuna')).toHaveTextContent(puntosVolcan[0].comuna)
        fireEvent.click(screen.getByText('Buscar zona'))
        expect(screen.getByTestId('zona')).toHaveTextContent(puntosVolcan[0].zonaId)
        fireEvent.click(screen.getByText('Volver a zonas'))
        expect(cambiarAncla).toHaveBeenCalledWith('#seccion-busqueda')
        expect(screen.getByTestId('punto')).toHaveTextContent('ninguno')
        fireEvent.click(screen.getByText('Abrir zona'))
        expect(screen.getByTestId('zona')).toHaveTextContent(puntosVolcan[0].zonaId)

        // En celular y tableta se muestra primero el detalle de la zona
        const anchoAnterior = window.innerWidth
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 375 })
        fireEvent.click(screen.getByText('Abrir zona'))
        expect(cambiarAncla).toHaveBeenLastCalledWith('#detalle-sucursal')

        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 800 })
        fireEvent.click(screen.getByText('Buscar zona'))
        expect(cambiarAncla).toHaveBeenLastCalledWith('#detalle-sucursal')
        fireEvent.click(screen.getByText('Abrir zona'))
        expect(cambiarAncla).toHaveBeenLastCalledWith('#detalle-sucursal')

        // En escritorio deben verse el mapa y la ficha desde el inicio de la sección
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1280 })
        fireEvent.click(screen.getByText('Abrir zona'))
        expect(cambiarAncla).toHaveBeenLastCalledWith('#seccion-mapa-directorio')
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: anchoAnterior })
    })

    // Incorrecta: La búsqueda externa debe actualizarse si la URL cambia sin desmontar esta vista
    // Prueba corregida: Sincronizar los filtros con la dirección actual y limpiar los parámetros que hayan dejado de ser válidos
    it('Incorrecta: Sincroniza la selección al recibir otra búsqueda desde la portada', () => {
        const { rerender } = render(<SucursalesContainer terminoBusqueda="Chillán" />)
        rerender(<SucursalesContainer terminoBusqueda="Concepción" />)
        expect(screen.getByTestId('region')).toHaveTextContent('Región del Biobío')
    })
})
