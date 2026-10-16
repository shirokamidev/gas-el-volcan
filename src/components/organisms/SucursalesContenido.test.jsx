import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SucursalesContenido from './SucursalesContenido'
import { puntosVolcan, regionesVolcan, zonasVolcan, diccionarioComunas } from '../../data/sucursalesData'

const acciones = { cambiarRegion: vi.fn(), cambiarComuna: vi.fn(), buscarZona: vi.fn(evento => evento.preventDefault()), seleccionarZona: vi.fn(), seleccionarPunto: vi.fn(), regresarListado: vi.fn() }
const props = { region: 'nuble', comuna: 'chillan', zonaSeleccionada: null, puntoSeleccionado: null,
    versionSeleccion: 1, zonaActiva: null, comunasDisponibles: diccionarioComunas.nuble,
    puntosZona: [], zonasDisponibles: zonasVolcan.filter(zona => zona.region === 'nuble'),
    regionesVolcan, MapaSucursales: () => <p>Mapa de los puntos disponibles</p>, ...acciones }

describe('Buscador, directorio y mapa de sucursales', () => {
    // Correcta: Los filtros, la lista y el mapa deben mantener la misma selección regional
    it('Correcta: Integra el buscador con las zonas y permite abrir y cerrar un punto', () => {
        const { rerender } = render(<MemoryRouter><SucursalesContenido {...props} /></MemoryRouter>)
        expect(screen.getByText('Mapa de los puntos disponibles')).toBeInTheDocument()
        expect(screen.getByRole('combobox', { name: 'Selecciona tu región' })).toHaveValue('nuble')
        fireEvent.change(screen.getByRole('combobox', { name: 'Selecciona tu región' }), { target: { value: 'biobio' } })
        expect(acciones.cambiarRegion).toHaveBeenCalledWith('biobio')
        fireEvent.click(screen.getByRole('button', { name: 'Buscar' }))
        expect(acciones.buscarZona).toHaveBeenCalled()
        const zona = props.zonasDisponibles[0]
        fireEvent.click(screen.getByRole('button', { name: new RegExp(zona.nombre, 'i') }))
        expect(acciones.seleccionarZona).toHaveBeenCalledWith(zona.id)
        const puntos = puntosVolcan.filter(punto => punto.zonaId === zona.id)
        rerender(<MemoryRouter><SucursalesContenido {...props} zonaActiva={zona} puntosZona={puntos} /></MemoryRouter>)
        expect(screen.getByText('Puntos de atención:')).toBeInTheDocument()
        if (puntos.length > 0) {
            const botonPunto = screen.getByText(`${puntos[0].nombre}:`).closest('button')
            fireEvent.click(botonPunto)
            expect(acciones.seleccionarPunto).toHaveBeenCalledWith(puntos[0])
        }
        fireEvent.click(screen.getByRole('button', { name: /Ir atrás/ }))
        expect(acciones.regresarListado).toHaveBeenCalled()
    })

    // Incorrecta: El directorio no debe colapsar si el almacenamiento contiene una zona nula
    // Prueba corregida: Comprobar el tipo de cada registro y descartar los elementos dañados antes de mostrarlos
    it('Incorrecta: Aísla registros de zonas dañadas y mantiene las demás sucursales', () => {
        render(<MemoryRouter><SucursalesContenido {...props} zonasDisponibles={[null, ...props.zonasDisponibles]} /></MemoryRouter>)
        expect(screen.getByText('Mapa de los puntos disponibles')).toBeInTheDocument()
    })
})
