import { establecerDatos } from '../../services/productosApi'
import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { solicitar } from '../../services/api'
vi.mock('../../services/api', () => ({ solicitar: vi.fn() }))
import { MemoryRouter } from 'react-router-dom'
import AdminFormularioProducto from './AdminFormularioProducto'
import AdminFormularioProductoContainer from '../../containers/AdminFormularioProductoContainer'
import { ProductosProvider } from '../../context/ProductosContext'

// La navegación visual no interviene en los cálculos ni en el guardado de la ficha
vi.mock('../templates/LayoutAdmin', () => ({
    default: ({ children }) => <main>{children}</main>
}))

const datos = {
    codigo: 'CL001',
    nombre: 'Cilindro GLP 5 kg',
    categoria: '1',
    precioResidencial: '6500',
    precioComercial: '6000',
    stock: '80',
    stockCritico: '',
    descripcion: '',
    imagen: ''
}

function mostrar(guardar, errores = {}) {
    render(
        <MemoryRouter>
            <AdminFormularioProducto
                datos={datos}
                cambiar={vi.fn()}
                guardar={guardar}
                errores={errores}
                error=""
                edicion={false}
            />
        </MemoryRouter>
    )
}

describe('AdminFormularioProducto', () => {
    // Correcta: El error del código debe mostrarse junto al campo de origen
    it('Correcta: Asocia el error obligatorio al código del producto', () => {
        mostrar(vi.fn(), { codigo: 'El código es obligatorio.' })
        const campo = screen.getByRole('textbox', { name: /Código/ })
        expect(campo).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByRole('alert')).toHaveTextContent('El código es obligatorio.')

        // El mismo formulario diferencia el guardado de cambios de la creación
        cleanup()
        const guardar = vi.fn(evento => evento.preventDefault())
        const cambiar = vi.fn()
        render(<MemoryRouter><AdminFormularioProducto
            datos={{ ...datos, descripcion: 'Cilindro de uso doméstico', stockCritico: '5' }}
            cambiar={cambiar}
            guardar={guardar}
            errores={{ descripcion: 'La descripción requiere revisión' }}
            error="Revisa los datos antes de guardar"
            edicion={true}
        /></MemoryRouter>)
        expect(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' })).toBeInTheDocument()
        expect(screen.getByText('Revisa los datos antes de guardar')).toHaveAttribute('role', 'alert')
        fireEvent.change(screen.getByRole('textbox', { name: /Descripción del producto/ }), {
            target: { value: 'Detalle corregido' }
        })
        expect(cambiar).toHaveBeenCalledWith('descripcion', 'Detalle corregido')
        fireEvent.submit(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' }).closest('form'))
        expect(guardar).toHaveBeenCalledOnce()
    })

    // Incorrecta: Un identificador heredado corrupto no debe afectar a un producto nuevo
    // Prueba corregida: Calcular el siguiente ID únicamente con enteros positivos válidos
    it('Incorrecta: No guarda un ID nulo al crear desde inventario con identificador heredado corrupto', async () => {
        establecerDatos([{
            id: 'legado-sin-id', codigo: 'CL001', nombre: 'Artículo heredado',
            categoria: '1', precioResidencial: 8000, precioComercial: 7500,
            stock: 4, stockCritico: 1, descripcion: '', imagen: ''
        }])
        render(
            <MemoryRouter initialEntries={['/admin/productos/nuevo']}>
                <ProductosProvider>
                    <AdminFormularioProductoContainer />
                </ProductosProvider>
            </MemoryRouter>
        )
        const cambiarCampo = (nombre, valor) => {
            fireEvent.change(screen.getByRole('textbox', { name: nombre }), {
                target: { value: valor }
            })
        }
        cambiarCampo(/Código/, 'CL099')
        cambiarCampo(/Nombre del producto/, 'Cilindro nuevo')
        fireEvent.change(screen.getByRole('combobox', { name: /Categoría/ }), {
            target: { value: '1' }
        })
        fireEvent.change(screen.getByRole('spinbutton', { name: /Precio residencial/ }), {
            target: { value: '9800' }
        })
        fireEvent.change(screen.getByRole('spinbutton', { name: /Precio comercial/ }), {
            target: { value: '9100' }
        })
        fireEvent.change(screen.getByRole('spinbutton', { name: /Stock actual/ }), {
            target: { value: '12' }
        })
        solicitar.mockResolvedValueOnce({ id: 1 }).mockResolvedValueOnce([])
        fireEvent.click(screen.getByRole('button', { name: 'CREAR PRODUCTO' }))
        await waitFor(() => expect(solicitar).toHaveBeenCalledWith('/productos', 'POST', expect.objectContaining({ codigo: 'CL099' })))
        const nuevo = solicitar.mock.calls[0][2]
        expect(Number.isSafeInteger(nuevo.id)).toBe(true)
        expect(nuevo.id).toBeGreaterThan(0)
    })
})
