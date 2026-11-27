import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import CheckoutContenido from './CheckoutContenido'

const datos = { nombre: 'Ana Soto', telefono: '912345678', correo: 'ana.martinez@gmail.com', rut: '123456785', region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Calle Volcán 125', referencia: '', medioPago: 'Pago al recibir' }
const props = { datos, comunas: [{ valor: 'Chillán', texto: 'Chillán' }], regionesVolcan: [{ valor: 'Región de Ñuble', texto: 'Ñuble' }], confirmar: vi.fn(evento => evento.preventDefault()), cambiarCampo: vi.fn(), aceptado: true, setAceptado: vi.fn(), errores: {}, carrito: [], subtotal: 0, descuento: 0, despacho: 0, total: 0, mensaje: '' }

describe('Formulario de confirmación de compra', () => {
    // Correcta: El contenedor recibe la opción de pago elegida por el cliente sin modificarla
    it('Correcta: Propaga la selección de transferencia y conserva los datos de entrega', async () => {
        const cambiar = vi.fn()
        const confirmar = vi.fn(evento => evento.preventDefault())
        const aceptar = vi.fn()
        const alternarDireccion = vi.fn()
        const { rerender } = render(
            <MemoryRouter>
                <CheckoutContenido
                    {...props}
                    cambiarCampo={cambiar}
                    confirmar={confirmar}
                    setAceptado={aceptar}
                    cambiarDireccion={alternarDireccion}
                />
            </MemoryRouter>
        )
        await userEvent.click(screen.getByRole('radio', { name: 'Transferencia bancaria' }))
        expect(cambiar).toHaveBeenCalledWith('medioPago', 'Transferencia bancaria')
        expect(screen.getByText('Calle Volcán 125')).toBeInTheDocument()
        expect(screen.getByText('Dirección registrada')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('radio', { name: 'Enviar a otra dirección' }))
        expect(alternarDireccion).toHaveBeenCalledWith(true)
        expect(screen.queryByRole('combobox', { name: 'Región' })).not.toBeInTheDocument()
        fireEvent.change(screen.getByLabelText('Indicaciones para encontrar tu domicilio (opcional)'), {
            target: { value: 'Portón azul' }
        })
        expect(cambiar).toHaveBeenCalledWith('referencia', 'Portón azul')
        await userEvent.click(screen.getByRole('checkbox'))
        expect(aceptar).toHaveBeenCalledWith(false)
        fireEvent.click(screen.getByRole('button', { name: 'CONFIRMAR PEDIDO' }))
        expect(confirmar).toHaveBeenCalledTimes(1)

        // Los errores y el resumen de la compra se presentan desde las props del contenedor
        rerender(
            <MemoryRouter>
                <CheckoutContenido
                    {...props}
                    cambiarCampo={cambiar}
                    confirmar={confirmar}
                    setAceptado={aceptar}
                    carrito={[{
                        id: 4,
                        nombre: 'Cilindro de 11 kg',
                        imagen: '/producto.jpg',
                        cantidad: 2,
                        precioUnitarioVenta: 15000
                    }]}
                    subtotal={30000}
                    descuento={15}
                    despacho={4000}
                    total={29500}
                    errores={{
                        nombre: 'Revisa el destinatario.',
                        telefono: 'Revisa el teléfono.',
                        region: 'Selecciona una región.',
                        comuna: 'Selecciona una comuna.',
                        direccion: 'Ingresa calle y número.',
                        aceptado: 'Debes aceptar los términos.'
                    }}
                    mensaje="No se ha podido confirmar el pedido."
                />
            </MemoryRouter>
        )
        expect(screen.getByRole('link', { name: 'Ver detalle de Cilindro de 11 kg' })).toHaveAttribute('href', '/producto/4')
        expect(screen.getByText('Cilindro de 11 kg')).toBeInTheDocument()
        expect(screen.getByText('Descuento de cupón')).toBeInTheDocument()
        expect(screen.getByText('Revisa el destinatario.')).toBeInTheDocument()
        expect(screen.getByText('Chillán')).toBeInTheDocument()
        expect(screen.getByText('Enviar a otra dirección')).toBeInTheDocument()
        expect(screen.queryByRole('combobox', { name: /Región/ })).not.toBeInTheDocument()
        expect(screen.getByText('Dirección registrada')).toBeInTheDocument()
        expect(screen.getByText('Debes aceptar los términos.')).toBeInTheDocument()
        expect(screen.getByText('No se ha podido confirmar el pedido.')).toBeInTheDocument()

        // Otra dirección desbloquea región, comuna y calle, y muestra los errores propios.
        rerender(
            <MemoryRouter>
                <CheckoutContenido
                    {...props}
                    direccionGuardada={{ region: '', comuna: '', direccion: '' }}
                    usarOtraDireccion
                    datos={{ ...datos, region: '', comuna: '', direccion: '', referencia: 'a'.repeat(101) }}
                    cambiarCampo={cambiar}
                    comunas={[]}
                    cambiarDireccion={alternarDireccion}
                    errores={{
                        region: 'Debe seleccionar una región.',
                        comuna: 'Debe seleccionar una comuna.',
                        direccion: 'La dirección es obligatoria.',
                        referencia: 'La referencia no puede superar los 100 caracteres.'
                    }}
                    descuento={0}
                    carrito={[]}
                    mensaje=""
                />
            </MemoryRouter>
        )
        expect(screen.getByRole('combobox', { name: /Región/i })).toHaveValue('')
        expect(screen.getByRole('combobox', { name: /Comuna/i })).toBeDisabled()
        expect(screen.getByText('Debe seleccionar una región.')).toBeInTheDocument()
        expect(screen.getByText('Debe seleccionar una comuna.')).toBeInTheDocument()
        expect(screen.getByText('La dirección es obligatoria.')).toBeInTheDocument()
        expect(screen.getByText('La referencia no puede superar los 100 caracteres.')).toBeInTheDocument()
        expect(screen.queryByText('Descuento de cupón')).not.toBeInTheDocument()
        fireEvent.change(screen.getByLabelText(/Nombre del destinatario/i), { target: { value: 'Ana Soto Díaz' } })
        expect(cambiar).toHaveBeenCalledWith('nombre', 'Ana Soto Díaz')
    })

    // Incorrecta: Un importe corrupto no debe mostrarse como dinero válido en el resumen del cliente
    // Prueba corregida: Validar y convertir las cantidades a números finitos antes de calcular o mostrar resultados
    it('Incorrecta: No presenta importes NaN al recuperar precios dañados', () => {
        const articulo = { id: 1, nombre: 'Cilindro 5 kg', imagen: '/gas.jpg', cantidad: 1, precioUnitarioVenta: Number.NaN }
        render(<MemoryRouter><CheckoutContenido {...props} carrito={[articulo]} /></MemoryRouter>)
        expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
    })
})
