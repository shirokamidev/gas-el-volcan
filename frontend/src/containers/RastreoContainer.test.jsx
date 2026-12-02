import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RastreoContainer from './RastreoContainer'

const datos = vi.hoisted(() => ({ ordenes: [], consultar: vi.fn(() => null) }))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../services/almacenamientoOrdenes', () => ({
    consultarOrden: (...args) => datos.consultar(...args)
}))
vi.mock('../components/organisms/RastreoContenido', () => ({ default: propiedades => <section>
    <output data-testid="errores">{JSON.stringify(propiedades.errores)}</output><output data-testid="mensaje">{propiedades.mensaje}</output>
    <output data-testid="orden">{propiedades.ordenEncontrada && propiedades.ordenEncontrada.numero}{!propiedades.ordenEncontrada && 'ninguna'}</output>
    <button onClick={() => propiedades.setRut('123456785')}>Ingresar RUT</button>
    <button onClick={() => propiedades.setNumero('GV-684219-572361')}>Ingresar folio</button>
    <button onClick={() => propiedades.setNumero('folio-invalido')}>Ingresar folio incorrecto</button>
    <button onClick={propiedades.buscar}>Buscar pedido</button>
    <button onClick={propiedades.consultarOtroPedido}>Consultar otro pedido</button>
</section> }))

describe('Consulta de pedidos sin exponer datos de otros clientes', () => {
    // Correcta: Validar antes de buscar debe evitar consultas de pedidos con datos incompletos
    it('Correcta: Impide consultas incompletas y comunica cuando no existe coincidencia', () => {
        datos.consultar.mockClear()
        render(<MemoryRouter><RastreoContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Buscar pedido'))
        expect(datos.consultar).not.toHaveBeenCalled()
        expect(Object.values(JSON.parse(screen.getByTestId('errores').textContent)).some(Boolean)).toBe(true)

        // Corrige los campos y consulta un folio válido que todavía no existe
        fireEvent.click(screen.getByText('Ingresar RUT'))
        fireEvent.click(screen.getByText('Ingresar folio incorrecto'))
        expect(JSON.parse(screen.getByTestId('errores').textContent).numero).toBeTruthy()
        fireEvent.click(screen.getByText('Ingresar folio'))
        datos.consultar.mockReturnValueOnce(null)
        fireEvent.click(screen.getByText('Buscar pedido'))
        expect(datos.consultar).toHaveBeenCalledTimes(1)
        expect(screen.getByTestId('mensaje')).toHaveTextContent('No encontramos un pedido')

        // Al encontrar la orden, presenta el registro que mantiene el contexto
        const ordenEncontrada = {
            numero: 'GV-684219-572361',
            rut: '123456785',
            total: 17500
        }
        datos.ordenes = [ordenEncontrada]
        datos.consultar.mockReturnValueOnce(ordenEncontrada)
        fireEvent.click(screen.getByText('Buscar pedido'))
        expect(screen.getByTestId('orden')).toHaveTextContent('GV-684219-572361')

        // Modificar el folio descarta el resultado de la consulta anterior
        fireEvent.click(screen.getByText('Ingresar folio incorrecto'))
        expect(screen.getByTestId('orden')).toHaveTextContent('ninguna')
        fireEvent.click(screen.getByText('Buscar pedido'))
        expect(datos.consultar).toHaveBeenCalledTimes(2)
        // Reinicia la búsqueda sin recargar y limpia también un folio presente en la URL.
        fireEvent.click(screen.getByText('Consultar otro pedido'))
        expect(screen.getByTestId('errores')).toHaveTextContent('{}')
        expect(screen.getByTestId('mensaje')).toBeEmptyDOMElement()
        cleanup()
        render(<MemoryRouter initialEntries={['/rastreo?numero=GV-684219-572361']}><RastreoContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Consultar otro pedido'))
        expect(screen.getByTestId('orden')).toHaveTextContent('ninguna')
        datos.consultar.mockReset().mockReturnValue(null)
    })

    // Incorrecta: Una respuesta incoherente del servicio no debe permitir mostrar un pedido ajeno
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: Revalida el RUT del pedido cuando el servicio devuelve otra cuenta', () => {
        datos.consultar.mockReturnValue({ numero: 'GV-684219-572361', rut: '98765432K' })
        datos.ordenes = [{ numero: 'GV-684219-572361', rut: '98765432K', total: 25000 }]
        render(<MemoryRouter><RastreoContainer /></MemoryRouter>)
        fireEvent.click(screen.getByText('Ingresar RUT'))
        fireEvent.click(screen.getByText('Ingresar folio'))
        fireEvent.click(screen.getByText('Buscar pedido'))
        expect(screen.getByTestId('orden')).toHaveTextContent('ninguna')
    })
})
