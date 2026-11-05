import AdminCategoriasContainer from '../../containers/AdminCategoriasContainer'

vi.mock('../../context/ProductosContext', () => ({
    useProductos: () => ({ productos: [] })
}))
import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminCategoriasContenido from './AdminCategoriasContenido'

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({ children }) => <main>{children}</main>
}))

const categorias = [
    { id: 21, valor: 'reguladores', label: 'Reguladores' },
    { id: 22, valor: 'otros', label: 'Otros' }
]
function montar(datos, adicionales = {}) {
    const acciones = {
        cambiarNombre: vi.fn(),
        comenzarEdicion: vi.fn(),
        cancelarEdicion: vi.fn(),
        guardar: vi.fn(evento => evento.preventDefault()),
        eliminar: vi.fn()
    }
    const propiedades = {
        categorias: datos,
        productos: [],
        nombre: '',
        editarId: null,
        errorNombre: '',
        errorGeneral: '',
        mensaje: '',
        ...acciones,
        ...adicionales
    }
    render(
        <MemoryRouter>
            <AdminCategoriasContenido {...propiedades} />
        </MemoryRouter>
    )
    return acciones
}

describe('Identificación de categorías administradas', () => {
    // Correcta: Cada categoría debe ofrecer acciones legibles cuando los nombres son distintos
    it('Correcta: Presenta acciones independientes para cada categoría', () => {
        const acciones = montar(categorias)
        expect(screen.getByRole('button', { name: 'Editar Reguladores' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Eliminar Otros' })).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Editar Reguladores' }))
        expect(acciones.comenzarEdicion).toHaveBeenCalledWith(categorias[0])
        fireEvent.click(screen.getByRole('button', { name: 'Eliminar Otros' }))
        expect(acciones.eliminar).toHaveBeenCalledWith(categorias[1])
        fireEvent.change(screen.getByLabelText('Nombre de la categoría *'), {
            target: { value: 'Cilindros nuevos' }
        })
        expect(acciones.cambiarNombre).toHaveBeenCalledWith('Cilindros nuevos')
        fireEvent.click(screen.getByRole('button', { name: 'GUARDAR' }))
        expect(acciones.guardar).toHaveBeenCalledTimes(1)

        // Durante una edición, los errores deben estar asociados al campo y poder cancelarse
        cleanup()
        const editar = montar(categorias, {
            editarId: 21,
            nombre: 'Reguladores',
            productos: [{ categoria: 'reguladores' }],
            errorNombre: 'La categoría ya existe.',
            errorGeneral: 'Revisa los campos marcados.',
            mensaje: 'Registro pendiente de revisión.'
        })
        expect(screen.getByText('Editar categoría')).toBeInTheDocument()
        expect(screen.getByText('La categoría ya existe.')).toBeInTheDocument()
        expect(screen.getByLabelText('Nombre de la categoría *')).toHaveAttribute(
            'aria-describedby',
            'error-nombre-categoria'
        )
        expect(screen.getByText('Registro pendiente de revisión.')).toBeInTheDocument()
        expect(screen.getByRole('row', { name: /Reguladores 1/ })).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'CANCELAR' }))
        expect(editar.cancelarEdicion).toHaveBeenCalledTimes(1)
    })

    // Dos registros con un mismo rótulo requieren un identificador adicional accesible
    // Incorrecta: La recuperación de datos dañados no debe inutilizar todas las categorías válidas
    // Prueba corregida: Filtrar registros nulos al cargar la colección persistida
    it('Incorrecta: Mantiene operativas las categorías válidas cuando el almacenamiento incluye un registro nulo', () => {
        localStorage.setItem('categoriasVolcan', JSON.stringify([
            categorias[0],
            null,
            categorias[1]
        ]))
        expect(() => {
            render(
                <MemoryRouter>
                    <AdminCategoriasContainer />
                </MemoryRouter>
            )
        }).not.toThrow()
        expect(screen.getByText('Reguladores')).toBeInTheDocument()
        expect(screen.getByText('Otros')).toBeInTheDocument()
    })
})
