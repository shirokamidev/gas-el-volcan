import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CuentaContenido from './CuentaContenido'

vi.mock('./DetalleOrden', () => ({
    default: ({
        orden
    }) => <p>Detalle de {orden.numero}</p>
}))
const cuenta = { id: 8, nombre: 'Elena', apellidoPaterno: 'Rojas', region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Los Puelches 120' }
const props = { seccion: 'direcciones', primerNombre: 'Elena', usuarioActual: cuenta,
    actualizarPerfil: vi.fn(), cambiarPassword: vi.fn(), eliminarCuenta: vi.fn(),
    direcciones: [], direccion: { region: 'Región de Ñuble', comuna: 'Chillán', calle: 'Los Puelches 120', referencia: '' },
    cambiarDireccion: vi.fn(), comunas: [{ valor: 'Chillán', texto: 'Chillán' }],
    regionesVolcan: [{ valor: 'Región de Ñuble', texto: 'Ñuble' }], guardarDireccion: vi.fn(evento => evento.preventDefault()),
    quitarDireccion: vi.fn(), comenzarEdicionDireccion: vi.fn(), editandoDireccion: false, erroresDireccion: {},
    preferencia: false, setPreferencia: vi.fn(), guardarPreferencias: vi.fn(evento => evento.preventDefault()),
    mensaje: '', pedidosCliente: [], pedidoAbierto: '', alternarPedido: vi.fn(), textoPedido: () => 'Ver detalle' }

describe('Datos de la cuenta y protección de cantidades de compra', () => {
    // Correcta: El formulario de domicilio informa qué datos son obligatorios y conecta el guardado
    it('Correcta: Ofrece actualización de dirección y navegación por pedidos propios', () => {
        const { rerender } = render(<MemoryRouter><CuentaContenido {...props} /></MemoryRouter>)
        fireEvent.click(screen.getByRole('button', { name: 'GUARDAR DIRECCIÓN' }))
        expect(props.guardarDireccion).toHaveBeenCalled()
        expect(screen.getByRole('combobox', { name: /Comuna/i })).toHaveValue('Chillán')
        rerender(<MemoryRouter><CuentaContenido {...props} seccion="preferencias" /></MemoryRouter>)
        fireEvent.click(screen.getByRole('checkbox'))
        expect(props.setPreferencia).toHaveBeenCalledWith(true)
        fireEvent.click(screen.getByRole('button', { name: 'GUARDAR PREFERENCIAS' }))
        expect(props.guardarPreferencias).toHaveBeenCalled()
        rerender(<MemoryRouter><CuentaContenido {...props} seccion="pedidos" /></MemoryRouter>)
        expect(screen.getByText('Todavía no tienes pedidos registrados.')).toBeInTheDocument()
        rerender(<MemoryRouter><CuentaContenido {...props} seccion="seguridad" /></MemoryRouter>)
        expect(screen.getByRole('button', { name: 'ACTUALIZAR CONTRASEÑA' })).toBeInTheDocument()
        rerender(<MemoryRouter><CuentaContenido {...props} seccion="desconocida" /></MemoryRouter>)
        expect(screen.getByText('Sección no encontrada')).toBeInTheDocument()

        // El domicilio almacenado presenta sus datos y las acciones correspondientes
        const direccionGuardada = {
            region: 'Región de Ñuble',
            comuna: 'Chillán',
            calle: 'Los Puelches 120',
            referencia: 'Portón verde'
        }
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="direcciones"
                    direcciones={[direccionGuardada]}
                    mensaje="Dirección actualizada correctamente."
                />
            </MemoryRouter>
        )
        expect(screen.getByText('Portón verde')).toBeInTheDocument()
        expect(screen.getByText('Dirección actualizada correctamente.')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: /Editar/i }))
        expect(props.comenzarEdicionDireccion).toHaveBeenCalledTimes(1)
        fireEvent.click(screen.getByRole('button', { name: /Eliminar/i }))
        expect(props.quitarDireccion).toHaveBeenCalledTimes(1)

        // Los errores del domicilio editado se muestran junto al campo correspondiente
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="direcciones"
                    direcciones={[direccionGuardada]}
                    editandoDireccion
                    erroresDireccion={{ region: 'Selecciona una región.' }}
                />
            </MemoryRouter>
        )
        expect(screen.getByText('Actualizar dirección')).toBeInTheDocument()
        expect(screen.getByText('Selecciona una región.')).toBeInTheDocument()
        expect(screen.queryByText('Dirección actualizada correctamente.')).not.toBeInTheDocument()

        // Un pedido puede mostrar su detalle sin consultar el almacenamiento desde la vista
        const pedido = {
            numero: 'GV-694055-331927',
            total: 18000,
            estado: 'En camino',
            fecha: '2026-10-27T15:00:00Z'
        }
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="pedidos"
                    pedidosCliente={[pedido]}
                    pedidoAbierto="GV-694055-331927"
                    textoPedido={() => 'Ocultar detalle'}
                />
            </MemoryRouter>
        )
        expect(screen.getByText('Detalle de GV-694055-331927')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Ocultar detalle' }))
        expect(props.alternarPedido).toHaveBeenCalledWith('GV-694055-331927')

        // El comprobante se despliega dentro del pedido seleccionado.
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="pedidos"
                    pedidosCliente={[pedido]}
                    comprobanteAbierto="GV-694055-331927"
                    alternarComprobante={vi.fn()}
                />
            </MemoryRouter>
        )
        expect(screen.getByRole('region', { name: 'Comprobante del pedido GV-694055-331927' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Comprobante de compra' })).toBeInTheDocument()

        // Correcta: La boleta muestra únicamente los productos válidos de la compra.
        const pedidoConProductos = {
            ...pedido,
            cliente: 'Elena Rojas',
            direccion: 'Los Puelches 120',
            region: 'Región de Ñuble',
            comuna: 'Chillán',
            medioPago: 'Pago al recibir',
            subtotal: 6500,
            costoDespacho: 2500,
            total: 9000,
            productos: [null, { id: 1, nombre: 'Cilindro GLP 5 kg', cantidad: 1, precio: 6500 }]
        }
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="pedidos"
                    pedidosCliente={[pedidoConProductos]}
                    comprobanteAbierto="GV-694055-331927"
                    alternarComprobante={vi.fn()}
                />
            </MemoryRouter>
        )
        expect(screen.getByText('1 × Cilindro GLP 5 kg')).toBeInTheDocument()
        expect(screen.getAllByText('$6.500').length).toBeGreaterThan(0)
        expect(screen.getByText(/Chillán/)).toBeInTheDocument()
        // El comprobante puede imprimirse sin abrir otro pedido.
        const imprimir = vi.spyOn(window, 'print').mockImplementation(() => {})
        fireEvent.click(screen.getByRole('button', { name: /Imprimir comprobante/i }))
        expect(imprimir).toHaveBeenCalledOnce()
        imprimir.mockRestore()

        // El formulario de datos personales mantiene el RUT y correo protegidos
        rerender(<MemoryRouter><CuentaContenido {...props} seccion="" /></MemoryRouter>)
        expect(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' })).toBeInTheDocument()
        expect(screen.getByLabelText(/RUT/i)).toBeDisabled()

        // Una dirección con códigos antiguos muestra el dato guardado sin inventar otra comuna
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="direcciones"
                    direcciones={[{
                        region: 'otra-region',
                        comuna: 'otra-comuna',
                        calle: 'Ruta 100',
                        referencia: ''
                    }]}
                />
            </MemoryRouter>
        )
        expect(screen.getByText(/otra-comuna\s*·\s*otra-region/i)).toBeInTheDocument()

        // Los mensajes de error se mantienen junto a los campos que requieren corrección
        rerender(
            <MemoryRouter>
                <CuentaContenido
                    {...props}
                    seccion="direcciones"
                    direcciones={[direccionGuardada]}
                    editandoDireccion
                    mostrarAvisoDireccion
                    erroresDireccion={{
                        region: 'Selecciona una región.',
                        comuna: 'Selecciona una comuna.',
                        calle: 'La dirección es obligatoria.'
                    }}
                />
            </MemoryRouter>
        )
        expect(screen.getByText('Selecciona una comuna.')).toBeInTheDocument()
        expect(screen.getByText('La dirección es obligatoria.')).toBeInTheDocument()
        expect(screen.getByText('Revisa los campos marcados antes de guardar.')).toBeInTheDocument()
    })

    // Incorrecta: Los importes persistidos no pueden verse como NaN dentro de un comprobante
    // Prueba corregida: Comprobar que todos los importes sean números finitos antes de generar totales y comprobantes
    it('Incorrecta: Aísla pedidos con importes que no son números válidos', () => {
        const orden = { numero: 'GV-694055-331927', total: NaN, estado: 'En preparación', fecha: '2026-10-01' }
        render(<MemoryRouter><CuentaContenido {...props} seccion="pedidos" pedidosCliente={[orden]} /></MemoryRouter>)
        expect(screen.queryByText(/NaN/i)).not.toBeInTheDocument()
    })
})
