import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CuentaContainer from './CuentaContainer'

const datos = vi.hoisted(() => ({
    usuario: { id: 8, nombre: 'Elena', apellidoPaterno: 'Rojas', rut: '123456785', correo: 'elena.rojas@gmail.com', region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Los Puelches 120' },
    ordenes: [], perfil: vi.fn(() => ({ exito: true })), guardar: vi.fn(() => true)
}))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: datos.usuario,
        actualizarPerfil: datos.perfil,
        cambiarPassword: vi.fn(),
        eliminarCuenta: vi.fn()
    })
}))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../services/almacenamientoDatos', () => ({
    leerArreglo: (clave, datosIniciales) => datosIniciales,
    guardarArreglo: (...args) => datos.guardar(...args)
}))
vi.mock('../components/organisms/CuentaContenido', () => ({
    default: propiedades => (
        <section>
            <output data-testid="pedidos">
                {propiedades.pedidosCliente.map(orden => orden.numero).join(',')}
            </output>
            <output data-testid="direcciones">{propiedades.direcciones.length}</output>
            <output data-testid="mensaje">{propiedades.mensaje}</output>
            <output data-testid="pedido-abierto">{propiedades.pedidoAbierto}</output>
            <output data-testid="detalle-pedido">{propiedades.textoPedido('GV-331566-835015')}</output>
            <output data-testid="comprobante-abierto">{propiedades.comprobanteAbierto}</output>
            <output data-testid="errores-direccion">
                {Object.values(propiedades.erroresDireccion).join(',')}
            </output>
            <output data-testid="edicion">
                {String(propiedades.editandoDireccion)}
            </output>
            <button onClick={() => propiedades.cambiarDireccion('calle', 'El Roble 123')}>
                Cambiar calle
            </button>
            <button onClick={() => propiedades.cambiarDireccion('region', 'Región del Biobío')}>
                Cambiar región
            </button>
            <button onClick={() => propiedades.cambiarDireccion('comuna', 'Chillán')}>
                Cambiar comuna
            </button>
            <button onClick={() => propiedades.cambiarDireccion('comuna', 'Concepción')}>
                Elegir Concepción
            </button>
            <button onClick={propiedades.guardarDireccion}>Guardar despacho</button>
            <button onClick={() => propiedades.alternarPedido('GV-331566-835015')}>
                Mostrar pedido
            </button>
            <button onClick={() => propiedades.alternarComprobante('GV-331566-835015')}>
                Mostrar comprobante
            </button>
            <button onClick={propiedades.comenzarEdicionDireccion}>
                Editar dirección
            </button>
            <button onClick={propiedades.quitarDireccion}>Eliminar dirección</button>
            <button onClick={propiedades.guardarPreferencias}>Guardar preferencias</button>
            <button onClick={() => propiedades.setPreferencia(true)}>Activar novedades</button>
        </section>
    )
}))

describe('Cuenta cliente y separación de pedidos particulares', () => {
    // Correcta: La cuenta conserva un domicilio operativo y solo presenta las órdenes del cliente
    it('Correcta: Actualiza una dirección y reconoce la orden del titular', async () => {
        datos.ordenes = [{ numero: 'GV-331566-835015', usuarioId: 8, correo: 'elena.rojas@gmail.com', total: 17000 }]
        datos.guardar.mockClear()
        render(<MemoryRouter initialEntries={['/mi-cuenta/direcciones']}><CuentaContainer /></MemoryRouter>)
        expect(screen.getByTestId('pedidos')).toHaveTextContent('GV-331566-835015')
        fireEvent.click(screen.getByText('Cambiar calle'))
        fireEvent.click(screen.getByText('Guardar despacho'))
        await waitFor(() => expect(datos.perfil).toHaveBeenCalledWith(expect.objectContaining({ direccion: 'El Roble 123' })))
        await waitFor(() => expect(screen.getByTestId('mensaje')).toHaveTextContent('Dirección actualizada'))

        // Al consultar dos veces el mismo pedido se abre y se cierra su detalle
        fireEvent.click(screen.getByText('Mostrar pedido'))
        expect(screen.getByTestId('pedido-abierto')).toHaveTextContent('GV-331566-835015')
        expect(screen.getByTestId('detalle-pedido')).toHaveTextContent('Ocultar detalle')
        fireEvent.click(screen.getByText('Mostrar pedido'))
        expect(screen.getByTestId('pedido-abierto')).toBeEmptyDOMElement()
        expect(screen.getByTestId('detalle-pedido')).toHaveTextContent('Ver detalle')

        // Correcta: El comprobante corresponde al pedido abierto y no despliega otra compra.
        fireEvent.click(screen.getByText('Mostrar comprobante'))
        expect(screen.getByTestId('comprobante-abierto')).toHaveTextContent('GV-331566-835015')
        fireEvent.click(screen.getByText('Mostrar pedido'))
        expect(screen.getByTestId('comprobante-abierto')).toBeEmptyDOMElement()
        expect(screen.getByTestId('pedido-abierto')).toHaveTextContent('GV-331566-835015')
        fireEvent.click(screen.getByText('Mostrar comprobante'))
        expect(screen.getByTestId('pedido-abierto')).toBeEmptyDOMElement()
        fireEvent.click(screen.getByText('Mostrar comprobante'))
        expect(screen.getByTestId('comprobante-abierto')).toBeEmptyDOMElement()

        // Las preferencias de la cuenta se guardan mediante la actualización del perfil
        fireEvent.click(screen.getByText('Guardar preferencias'))
        await waitFor(() => expect(datos.perfil).toHaveBeenCalledWith({ novedades: false }))
        await waitFor(() => expect(datos.perfil).toHaveBeenCalledWith({ novedades: false }))
        fireEvent.click(screen.getByText('Activar novedades'))
        expect(screen.getByTestId('mensaje')).toBeEmptyDOMElement()
        fireEvent.click(screen.getByText('Guardar preferencias'))
        await waitFor(() => expect(datos.perfil).toHaveBeenCalledWith({ novedades: true }))

        // La dirección existente se puede volver a editar y retirar
        fireEvent.click(screen.getByText('Editar dirección'))
        expect(screen.getByTestId('edicion')).toHaveTextContent('true')
        fireEvent.click(screen.getByText('Eliminar dirección'))
        await waitFor(() => expect(screen.getByTestId('direcciones')).toHaveTextContent('0'))
        expect(datos.perfil).toHaveBeenCalledWith({
            direccion: '',
            region: '',
            comuna: '', referencia: ''
        })

        // Al faltar la dirección, se informan los campos obligatorios en vez de guardar
        datos.guardar.mockClear()
        fireEvent.click(screen.getByText('Guardar despacho'))
        expect(datos.guardar).not.toHaveBeenCalled()
        expect(screen.getByTestId('errores-direccion')).toHaveTextContent(
            'Debe seleccionar una región.'
        )

        // Una comuna de otra región no se registra en la dirección
        fireEvent.click(screen.getByText('Cambiar región'))
        fireEvent.click(screen.getByText('Cambiar comuna'))
        fireEvent.click(screen.getByText('Cambiar calle'))
        fireEvent.click(screen.getByText('Guardar despacho'))
        expect(datos.guardar).not.toHaveBeenCalled()
        expect(screen.getByTestId('errores-direccion')).toHaveTextContent(
            'Debe seleccionar una comuna.'
        )

        // El servicio puede rechazar la eliminación sin perder la dirección actual
        datos.guardar.mockReturnValueOnce(false)
        fireEvent.click(screen.getByText('Eliminar dirección'))
        expect(screen.getByTestId('mensaje')).toHaveTextContent(
            'No se pudo eliminar la dirección.'
        )

        // Una dirección válida no se confirma si falla la actualización del perfil
        fireEvent.click(screen.getByText('Elegir Concepción'))
        datos.perfil.mockReturnValueOnce({
            exito: false,
            mensaje: 'No se pudo actualizar el perfil.'
        })
        fireEvent.click(screen.getByText('Guardar despacho'))
        expect(screen.getByTestId('mensaje')).toHaveTextContent('No se pudo actualizar el perfil.')
        expect(screen.getByTestId('direcciones')).toHaveTextContent('0')

        // El mismo domicilio sí queda registrado al recuperarse el guardado
        fireEvent.click(screen.getByText('Guardar despacho'))
        expect(screen.getByTestId('direcciones')).toHaveTextContent('1')
        expect(datos.perfil).toHaveBeenCalledWith({
            direccion: 'El Roble 123',
            region: 'Región del Biobío',
            comuna: 'Concepción', referencia: ''
        })

        // Una cuenta recién creada no tiene dirección para editar
        cleanup()
        const usuarioConDireccion = datos.usuario
        datos.usuario = { ...usuarioConDireccion, region: '', comuna: '', direccion: '' }
        render(<MemoryRouter><CuentaContainer /></MemoryRouter>)
        expect(screen.getByTestId('direcciones')).toHaveTextContent('0')
        fireEvent.click(screen.getByText('Editar dirección'))
        expect(screen.getByTestId('edicion')).toHaveTextContent('false')
        cleanup()
        datos.usuario = usuarioConDireccion
    })

    // Incorrecta: Dos cuentas distintas no deben compartir órdenes solo por un correo antiguo repetido
    // Prueba corregida: Comprobar la cuenta activa y validar los datos persistidos antes de realizar cambios
    it('Incorrecta: Excluye compras de otro usuario aunque coincida su correo heredado', () => {
        datos.ordenes = [{ numero: 'GV-827739-263525', usuarioId: 99, correo: 'elena.rojas@gmail.com', total: 45000 }]
        render(<MemoryRouter><CuentaContainer /></MemoryRouter>)
        expect(screen.getByTestId('pedidos')).not.toHaveTextContent('GV-827739-263525')

        // Incorrecta: Los registros antiguos sin identificador requieren RUT y correo del titular.
        cleanup()
        datos.ordenes = [
            null,
            { numero: 'GV-111111-222222', rut: '123456785', correo: 'elena.rojas@gmail.com' },
            { numero: 'GV-333333-444444', rut: '888888888', correo: 'elena.rojas@gmail.com' },
            { numero: 'GV-555555-666666', rut: '123456785', correo: 'otro@gmail.com' }
        ]
        render(<MemoryRouter><CuentaContainer /></MemoryRouter>)
        expect(screen.getByTestId('pedidos')).toHaveTextContent('GV-111111-222222')
        expect(screen.getByTestId('pedidos')).not.toHaveTextContent('GV-333333-444444')
        expect(screen.getByTestId('pedidos')).not.toHaveTextContent('GV-555555-666666')
    })
})
