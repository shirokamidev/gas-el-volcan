import { describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import RastreoContenido from './RastreoContenido'

vi.mock('./DetalleOrden', () => ({
    default: ({ orden, onConsultarOtro }) => <div>
        <p>Pedido consultado: {orden.numero}</p>
        {onConsultarOtro && <button type="button" onClick={onConsultarOtro}>Consultar otro pedido</button>}
    </div>
}))

const base = {
    rut: '123456785', numero: 'GV-684219-572361', setRut: vi.fn(), setNumero: vi.fn(),
    setOrdenEncontrada: vi.fn(), errores: {}, mensaje: '', buscar: vi.fn(evento => evento.preventDefault()),
    ordenEncontrada: null
}

describe('Formulario de rastreo y protección de la consulta', () => {
    // Correcta: Cualquier cambio de identificador debe descartar la orden anterior
    it('Correcta: Conserva el formulario accesible y descarta resultados al editar la búsqueda', () => {
        const cambiarRut = vi.fn()
        const limpiar = vi.fn()
        const buscar = vi.fn(evento => evento.preventDefault())
        render(<RastreoContenido {...base} setRut={cambiarRut} setOrdenEncontrada={limpiar}
            buscar={buscar} errores={{ numero: 'Revisa el número de pedido.' }} />)
        fireEvent.change(screen.getByLabelText(/RUT del destinatario/i), { target: { value: '123456789' } })
        expect(cambiarRut).toHaveBeenCalledWith('123456789')
        expect(limpiar).toHaveBeenCalledWith(null)
        expect(screen.getByLabelText(/Número de pedido/i)).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByText('Revisa el número de pedido.')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'CONSULTAR PEDIDO' }))
        expect(buscar).toHaveBeenCalledTimes(1)
        fireEvent.change(screen.getByLabelText(/Número de pedido/i), {
            target: { value: 'GV-893426-725847' }
        })
        expect(base.setNumero).toHaveBeenCalledWith('GV-893426-725847')
        cleanup()
        const consultarOtro = vi.fn()
        render(
            <RastreoContenido
                {...base}
                consultarOtroPedido={consultarOtro}
                ordenEncontrada={{ numero: 'GV-684219-572361', rut: base.rut }}
            />
        )
        expect(screen.getByText('Pedido consultado: GV-684219-572361')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Consultar otro pedido' }))
        expect(consultarOtro).toHaveBeenCalledTimes(1)
        const distribucion = document.querySelector('.rastreo-distribucion')
        expect(distribucion.querySelector('.rastreo-lateral')).toBeInTheDocument()

        // Una consulta rechazada informa los errores de RUT y número por separado
        cleanup()
        render(
            <RastreoContenido
                {...base}
                errores={{ rut: 'Revisa el RUT ingresado.', numero: 'Número de pedido obligatorio.' }}
                mensaje="No encontramos un pedido con esos datos."
            />
        )
        expect(screen.getByLabelText(/RUT del destinatario/i)).toHaveAttribute('aria-invalid', 'true')
        expect(screen.getByLabelText(/RUT del destinatario/i)).toHaveAttribute('aria-describedby', 'error-rut-rastreo')
        expect(screen.getByLabelText(/Número de pedido/i)).toHaveAttribute('aria-describedby', 'error-numero-rastreo')
        expect(screen.getByText('Revisa el RUT ingresado.')).toBeInTheDocument()
        expect(screen.getByText('Revisa los campos marcados antes de consultar.')).toBeInTheDocument()
        expect(screen.getByText('No encontramos un pedido con esos datos.')).toBeInTheDocument()
    })

    // Incorrecta: Un resultado ajeno nunca debería ser presentado por una consulta de otro RUT
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: No expone una orden cuyo RUT es diferente al consultado', () => {
        render(<RastreoContenido {...base} ordenEncontrada={{ numero: 'GV-684219-572361', rut: '987654321' }} />)
        expect(screen.queryByText('Pedido consultado: GV-684219-572361')).not.toBeInTheDocument()
    })
})
