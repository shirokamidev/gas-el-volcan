import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import CatalogoContenido from './CatalogoContenido'

const acciones = {
    setTerminoBusqueda: vi.fn(), setFiltrosMovilVisible: vi.fn(), handleBuscar: vi.fn(evento => evento.preventDefault()),
    handleRestablecer: vi.fn(), handleSeleccionarCategoria: vi.fn(), handleCerrarFiltros: vi.fn(),
    handleMostrarResultados: vi.fn(), handleImprimir: vi.fn()
}
const categorias = [{ id: 1, valor: 'todos', label: 'Todos' }, { id: 2, valor: 'cilindros', label: 'Cilindros de gas' }]
const props = { ...acciones, categorias, categoriaSeleccionada: 'cilindros', categoriaAplicada: 'cilindros',
    terminoBusqueda: '5 kg', busquedaActiva: '5 kg', filtrosMovilVisible: true,
    productosFiltrados: [{ id: 7, nombre: 'Cilindro de 5 kg' }],
    TarjetaProducto: ({ producto }) => <p>{producto.nombre}</p> }

describe('Interacción con los filtros y resultados del catálogo', () => {
    // Correcta: El panel refleja los resultados del filtro y conserva la confirmación móvil de categoría
    it('Correcta: Relaciona categoría, búsqueda y cantidad de productos con sus acciones', () => {
        render(<CatalogoContenido {...props} />)
        expect(screen.getByText('Cilindro de 5 kg')).toBeInTheDocument()
        expect(screen.getByText(/Mostrando 1 resultado/)).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Mostrar resultados' }))
        expect(acciones.handleMostrarResultados).toHaveBeenCalled()
        fireEvent.click(screen.getByRole('button', { name: /Imprimir catálogo/i }))
        expect(acciones.handleImprimir).toHaveBeenCalled()

        // El catálogo completo no debe mostrar filtros activos ni controles de reinicio
        cleanup()
        render(<CatalogoContenido
            {...props}
            categoriaSeleccionada="todos"
            categoriaAplicada="todos"
            terminoBusqueda=""
            busquedaActiva=""
            filtrosMovilVisible={false}
            productosFiltrados={[]}
        />)
        expect(screen.getByText(/No se encontraron productos/)).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Restablecer filtros' })).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Abrir filtros' })).toHaveAttribute('aria-expanded', 'false')
        fireEvent.click(screen.getByRole('button', { name: 'Abrir filtros' }))
        expect(acciones.setFiltrosMovilVisible).toHaveBeenCalledWith(true)

        // Una categoría sin artículos permite recuperar el listado sin perder el buscador
        cleanup()
        render(<CatalogoContenido
            {...props}
            categoriaAplicada="cilindros"
            busquedaActiva=""
            productosFiltrados={[]}
        />)
        fireEvent.click(screen.getByRole('button', { name: 'Restablecer filtros' }))
        expect(acciones.handleRestablecer).toHaveBeenCalled()
    })

    // Incorrecta: Si una categoría dejó de existir, el filtro debe evitar una etiqueta indeterminada
    // Prueba corregida: Sincronizar las categorías del inventario con los filtros y sus identificadores persistidos
    it('Incorrecta: Informa que la categoría seleccionada ya no está disponible', () => {
        render(<CatalogoContenido {...props} categorias={[]} categoriaAplicada="descontinuados" productosFiltrados={[]} />)
        expect(screen.getByRole('alert')).toHaveTextContent('categoría')
    })
})
