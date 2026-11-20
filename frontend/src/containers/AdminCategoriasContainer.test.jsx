import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import AdminCategoriasContainer from './AdminCategoriasContainer'

const datos = vi.hoisted(() => ({ productos: [], guardar: vi.fn(() => true), categorias: [{ id: 1, valor: 'cilindros', label: 'Cilindros' }] }))
vi.mock('../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos
    })
}))
vi.mock('../services/categoriasLocales', () => ({
    cargarCategorias: () => datos.categorias,
    guardarCategorias: (...args) => datos.guardar(...args)
}))
vi.mock('../components/organisms/AdminCategoriasContenido', () => ({
    default: propiedades => (
        <section>
            <output data-testid="mensaje">{propiedades.mensaje}</output>
            <output data-testid="error">{propiedades.errorNombre}</output>
            <output data-testid="general">{propiedades.errorGeneral}</output>
            <output data-testid="categorias">
                {propiedades.categorias.map(item => item.label).join(',')}
            </output>
            <button onClick={() => propiedades.cambiarNombre('Accesorios Industriales')}>
                Escribir categoría
            </button>
            <button onClick={() => propiedades.cambiarNombre('')}>
                Borrar nombre
            </button>
            <button onClick={propiedades.guardar}>Guardar categoría</button>
            <button onClick={() => propiedades.comenzarEdicion(propiedades.categorias[0])}>
                Editar
            </button>
            <button onClick={propiedades.cancelarEdicion}>Cancelar edición</button>
            <button onClick={() => propiedades.eliminar(propiedades.categorias[0])}>
                Eliminar
            </button>
        </section>
    )
}))

describe('Persistencia y consistencia de categorías administrativas', () => {
    beforeEach(() => {
        datos.productos = []
        datos.categorias = [{ id: 1, valor: 'cilindros', label: 'Cilindros' }]
        datos.guardar.mockReset().mockReturnValue(true)
        vi.stubGlobal('confirm', vi.fn(() => true))
    })

    // Correcta: Una categoría nueva debe persistirse con un identificador estable y una URL sin tildes
    it('Correcta: Registra una categoría y protege las utilizadas por el inventario', () => {
        const { rerender } = render(<AdminCategoriasContainer />)
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(screen.getByTestId('error')).toHaveTextContent(
            'El nombre de la categoría es obligatorio.'
        )
        fireEvent.click(screen.getByText('Escribir categoría'))
        expect(screen.getByTestId('error')).toBeEmptyDOMElement()
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(datos.guardar).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ valor: 'accesorios-industriales', label: 'Accesorios Industriales' })]))
        expect(screen.getByText('Categoría guardada correctamente.')).toBeInTheDocument()
        datos.productos = [{ id: 8, categoria: 'cilindros' }]
        rerender(<AdminCategoriasContainer />)
        fireEvent.click(screen.getByText('Eliminar'))
        expect(screen.getByText('No puedes eliminar una categoría que tiene productos asociados.')).toBeInTheDocument()

        // Una segunda inscripción con el mismo nombre debe detenerse antes de persistir
        const guardados = datos.guardar.mock.calls.length
        fireEvent.click(screen.getByText('Escribir categoría'))
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(datos.guardar).toHaveBeenCalledTimes(guardados)
        expect(screen.getByTestId('error')).toHaveTextContent(
            'Ya existe una categoría con ese nombre.'
        )

        // Es posible cancelar una edición o rechazar la eliminación desde la confirmación
        fireEvent.click(screen.getByText('Editar'))
        fireEvent.click(screen.getByText('Cancelar edición'))
        datos.productos = []
        rerender(<AdminCategoriasContainer />)
        const confirmar = vi.fn(() => false)
        vi.stubGlobal('confirm', confirmar)
        fireEvent.click(screen.getByText('Eliminar'))
        expect(confirmar).toHaveBeenCalledTimes(1)
        expect(datos.guardar).toHaveBeenCalledTimes(guardados)

        // Si falla el almacenamiento, la categoría existente sigue disponible
        confirmar.mockReturnValue(true)
        datos.guardar.mockReturnValueOnce(false)
        fireEvent.click(screen.getByText('Eliminar'))
        expect(screen.getByTestId('mensaje')).toHaveTextContent(
            'No se pudo eliminar la categoría.'
        )
        expect(screen.getByTestId('categorias')).toHaveTextContent('Cilindros')
        fireEvent.click(screen.getByText('Eliminar'))
        expect(screen.getByTestId('categorias')).not.toHaveTextContent('Cilindros')

        // La edición cambia el nombre pero mantiene el identificador del registro
        fireEvent.click(screen.getByText('Editar'))
        fireEvent.click(screen.getByText('Borrar nombre'))
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(screen.getByTestId('error')).toHaveTextContent(
            'El nombre de la categoría es obligatorio.'
        )
        fireEvent.click(screen.getByText('Escribir categoría'))
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(datos.guardar).toHaveBeenLastCalledWith(expect.arrayContaining([
            expect.objectContaining({ id: 2, valor: 'accesorios-industriales' })
        ]))
    })

    // Incorrecta: Cambiar el nombre de una categoría debería mantener coherente su identificador de URL
    // Prueba corregida: Sincronizar las categorías del inventario con los filtros y sus identificadores persistidos
    it('Incorrecta: Actualiza también el identificador al renombrar una categoría', () => {
        datos.categorias = [{ id: 1, valor: 'cilindros', label: 'Cilindros' }, { id: 2, valor: 'accesorios', label: 'Accesorios' }]
        render(<AdminCategoriasContainer />)
        fireEvent.click(screen.getByText('Editar'))
        fireEvent.click(screen.getByText('Escribir categoría'))
        fireEvent.click(screen.getByText('Guardar categoría'))
        expect(datos.guardar).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ id: 1, valor: 'accesorios-industriales' })]))
    })
})
