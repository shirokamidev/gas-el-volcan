// Pruebas de la página completa a través de su contenedor real
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminFormularioProductoPage from './AdminFormularioProductoPage'

const datos = vi.hoisted(() => ({ productos: [], guardar: vi.fn(() => true) }))
vi.mock('../../../context/ProductosContext', () => ({
    useProductos: () => ({
        productos: datos.productos,
        guardarProducto: (...args) => datos.guardar(...args)
    })
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children
    }) => <main>{children}</main>
}))
vi.mock('../../organisms/AdminFormularioProducto', () => ({ default: propiedades => <section>
    <output data-testid="error">{propiedades.error}</output><button onClick={() => propiedades.cambiar('nombre', 'Nuevo cilindro')}>Cambiar nombre</button>
    <button onClick={() => propiedades.cambiar('codigo', 'CL099')}>Cambiar código</button><button onClick={propiedades.guardar}>Guardar ficha</button>
</section> }))

const producto = { id: 4, codigo: 'CL004', nombre: 'Cilindro de 45 kg', categoria: '1', precioResidencial: 45000, precioComercial: 40000, stock: 30, stockCritico: 12, descripcion: 'Cilindro industrial con válvula de seguridad.', imagen: '/gas.svg' }
function montar() {
    return render(<MemoryRouter initialEntries={['/admin/productos/editar/4']}><Routes>
        <Route path="/admin/productos/editar/:id" element={<AdminFormularioProductoPage edicion />} />
        <Route path="/admin/productos" element={<p>Inventario actualizado</p>} />
    </Routes></MemoryRouter>)
}

describe('Integración de página: Edición administrativa y unicidad del código de producto', () => {
    // Correcta: El inventario conserva el identificador y solo actualiza la ficha editada
    it('Correcta: Guarda el producto editado y mantiene su identificador original', () => {
        datos.productos = [producto]
        datos.guardar.mockClear()
        montar()
        fireEvent.click(screen.getByText('Cambiar nombre'))
        fireEvent.click(screen.getByText('Guardar ficha'))
        expect(datos.guardar).toHaveBeenCalledWith(expect.objectContaining({ id: 4, nombre: 'Nuevo cilindro' }), expect.any(Function))
        expect(screen.getByText('Inventario actualizado')).toBeInTheDocument()
    })

    // Incorrecta: Un código heredado con espacios no puede duplicarse mediante una nueva edición
    // Prueba corregida: Normalizar el código y comprobar que no exista otro registro con el mismo identificador
    it('Incorrecta: Normaliza los códigos existentes antes de detectar una coincidencia', () => {
        datos.productos = [producto, { ...producto, id: 6, codigo: ' CL099 ' }]
        datos.guardar.mockClear()
        montar()
        fireEvent.click(screen.getByText('Cambiar código'))
        fireEvent.click(screen.getByText('Guardar ficha'))
        expect(datos.guardar).not.toHaveBeenCalled()
    })
})
