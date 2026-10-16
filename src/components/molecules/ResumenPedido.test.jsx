import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import ResumenPedido from './ResumenPedido'

describe('Resumen financiero de pedido', () => {
    // Correcta: El desglose normal separa importes, despacho y descuento sin perder información
    it('Correcta: Expone el descuento y el importe final de una compra válida', () => {
        render(<ResumenPedido subtotal={10000} descuento={15} costoDespacho={2500} total={11000} />)
        expect(screen.getByText('Descuento de cupón')).toBeInTheDocument()
        expect(screen.getByText('15%', { exact: false })).toBeInTheDocument()
        expect(screen.getByText('$11.000')).toBeInTheDocument()
    })

    // Un importe inválido no debe comunicarse como precio de venta terminado
    // Incorrecta: Un cálculo corrupto no puede publicarse como un monto legítimo en la boleta
    // Prueba corregida: Tratar por separado importes no finitos antes de formatear
    it('Incorrecta: Evita mostrar importes monetarios no finitos en el total del pedido', () => {
        const { rerender } = render(
            <ResumenPedido subtotal={9000} descuento={0} costoDespacho={2500} total={Number.NaN} />
        )
        const total = screen.getByText('Total').parentElement
        expect(total).not.toHaveTextContent(/NaN|Infinity/)
        rerender(<ResumenPedido subtotal={9000} descuento={0} costoDespacho={2500} total={Infinity} />)
        expect(screen.getByText('Total').parentElement).not.toHaveTextContent(/NaN|Infinity/)
    })
})
