import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CatalogoContainer from './CatalogoContainer'

const datos = vi.hoisted(() => ({ productos: [{ id: 1, codigo: 'CL001', nombre: 'Cilindro 5 kg', categoria: '1', stock: 7 }, { id: 2, codigo: 'MG002', nombre: 'Manguera de gas', categoria: '4', stock: 3 }] }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../services/gestionCategorias', () => ({
    cargarCategorias: () => [{
        id: 1,
        valor: 'todos',
        label: 'Todos'
    }, {
        id: 2,
        valor: '1',
        label: 'Cilindros'
    }, {
        id: 3,
        valor: '4',
        label: 'Accesorios'
    }]
}))
vi.mock('../components/organisms/CatalogoContenido', () => ({ default: propiedades => <section>
    <output data-testid="filtrados">{propiedades.productosFiltrados.map(producto => producto.nombre).join(',')}</output>
    <output data-testid="categoria">{propiedades.categoriaAplicada}</output>
    <output data-testid="filtros">{String(propiedades.filtrosMovilVisible)}</output>
    <button onClick={() => propiedades.setTerminoBusqueda('cilindro')}>Escribir búsqueda</button>
    <button onClick={() => propiedades.setTerminoBusqueda('producto inexistente')}>Escribir término inexistente</button>
    <button onClick={() => propiedades.setTerminoBusqueda('')}>Borrar término</button>
    <button onClick={propiedades.handleBuscar}>Buscar</button>
    <button onClick={() => propiedades.handleSeleccionarCategoria('4')}>Seleccionar accesorios</button>
    <button onClick={() => propiedades.setFiltrosMovilVisible(true)}>Abrir filtros</button>
    <button onClick={propiedades.handleMostrarResultados}>Mostrar resultados</button>
    <button onClick={propiedades.handleCerrarFiltros}>Cancelar filtros móviles</button>
    <button onClick={propiedades.handleRestablecer}>Restablecer</button>
    <button onClick={propiedades.handleImprimir}>Imprimir catálogo</button>
</section> }))

describe('Catálogo, categorías compartidas y filtros móviles', () => {
    beforeEach(() => {
        vi.stubGlobal('alert', vi.fn())
        vi.stubGlobal('print', vi.fn())
        window.matchMedia = vi.fn(() => ({
            matches: false,
            addListener: vi.fn(),
            removeListener: vi.fn()
        }))
        window.requestAnimationFrame = vi.fn(callback => callback())
    })

    // Correcta: Buscar debe filtrar resultados reales y restablecerlos sin cambiar el inventario
    it('Correcta: Filtra por nombre y categoría y recupera el catálogo completo', () => {
        render(<MemoryRouter initialEntries={['/productos']}><CatalogoContainer /></MemoryRouter>)
        expect(screen.getByTestId('filtrados')).toHaveTextContent('Manguera de gas')
        fireEvent.click(screen.getByText('Escribir búsqueda'))
        fireEvent.click(screen.getByText('Buscar'))
        expect(screen.getByTestId('filtrados')).toHaveTextContent('Cilindro 5 kg')
        expect(screen.getByTestId('filtrados')).not.toHaveTextContent('Manguera de gas')
        fireEvent.click(screen.getByText('Restablecer'))
        expect(screen.getByTestId('filtrados')).toHaveTextContent('Manguera de gas')

        // Las búsquedas sin términos o sin coincidencias no reemplazan resultados existentes
        fireEvent.click(screen.getByText('Borrar término'))
        fireEvent.click(screen.getByText('Buscar'))
        expect(window.alert).toHaveBeenCalled()
        fireEvent.click(screen.getByText('Escribir término inexistente'))
        fireEvent.click(screen.getByText('Buscar'))
        expect(screen.getByTestId('filtrados')).toHaveTextContent('Manguera de gas')

        // Los filtros móviles pueden cancelarse, confirmarse o cerrarse con Escape
        fireEvent.click(screen.getByText('Abrir filtros'))
        expect(screen.getByTestId('filtros')).toHaveTextContent('true')
        fireEvent.click(screen.getByText('Seleccionar accesorios'))
        fireEvent.click(screen.getByText('Cancelar filtros móviles'))
        expect(screen.getByTestId('filtros')).toHaveTextContent('false')
        fireEvent.click(screen.getByText('Abrir filtros'))
        fireEvent.keyDown(window, { key: 'Escape' })
        expect(screen.getByTestId('filtros')).toHaveTextContent('false')

        fireEvent.click(screen.getByText('Abrir filtros'))
        fireEvent.click(screen.getByText('Seleccionar accesorios'))
        fireEvent.click(screen.getByText('Mostrar resultados'))
        expect(screen.getByTestId('categoria')).toHaveTextContent('4')
        fireEvent.click(screen.getByText('Imprimir catálogo'))
        expect(window.print).toHaveBeenCalledTimes(1)

        // Al regresar a escritorio la categoría se aplica sin confirmación móvil
        window.matchMedia = vi.fn(() => ({ matches: true }))
        fireEvent.click(screen.getByText('Restablecer'))
        fireEvent.click(screen.getByText('Seleccionar accesorios'))
        expect(screen.getByTestId('categoria')).toHaveTextContent('4')
        fireEvent.click(screen.getByText('Abrir filtros'))
        fireEvent(window, new Event('resize'))
        expect(screen.getByTestId('filtros')).toHaveTextContent('false')
    })

    // Incorrecta: Al confirmar otra categoría, una búsqueda anterior no debería ocultar sus productos
    // Prueba corregida: Sincronizar las categorías del inventario con los filtros y sus identificadores persistidos
    it('Incorrecta: Limpia la búsqueda anterior al aplicar una nueva categoría móvil', () => {
        render(<MemoryRouter><CatalogoContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Escribir búsqueda'))
        fireEvent.click(screen.getByText('Buscar'))
        fireEvent.click(screen.getByText('Seleccionar accesorios'))
        fireEvent.click(screen.getByText('Mostrar resultados'))
        expect(screen.getByTestId('filtrados')).toHaveTextContent('Manguera de gas')
    })
    // Correcta: El catálogo actualiza sus resultados cuando cambia el inventario
    it('Correcta: Muestra los productos actualizados sin cambiar los filtros', () => {
        const productosOriginales = datos.productos
        const { rerender } = render(<MemoryRouter><CatalogoContainer /></MemoryRouter>)
        try {
            datos.productos = [{ id: 3, codigo: 'CL003', nombre: 'Cilindro 15 kg', categoria: '1', stock: 8 }]
            rerender(<MemoryRouter><CatalogoContainer /></MemoryRouter>)
            expect(screen.getByTestId('filtrados')).toHaveTextContent('Cilindro 15 kg')
            expect(screen.getByTestId('filtrados')).not.toHaveTextContent('Manguera de gas')
        } finally {
            datos.productos = productosOriginales
        }
    })
})
