import { useState } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import useCantidadProducto from '../../hooks/useCantidadProducto'
import ControlCantidad from './ControlCantidad'

function SelectorConInventarioActualizable() {
    const [stock, actualizarStock] = useState(4)
    const { cantidad, sumar, restar } = useCantidadProducto(stock)
    return <>
        <ControlCantidad nombreProducto="Cilindro" stock={stock} cantidad={cantidad} sumar={sumar} restar={restar} />
        <button type="button" onClick={() => actualizarStock(0)}>Agotar existencias</button>
    </>
}

describe('ControlCantidad', () => {
    // Correcta: Impide sumar una unidad cuando se alcanzó el stock
    it('Correcta: Impide sumar una unidad cuando se alcanzó el stock', async () => {
        const sumar = vi.fn()
        render(<ControlCantidad nombreProducto="Cilindro" stock={2} cantidad={2} sumar={sumar} restar={vi.fn()} />)
        const boton = screen.getByRole('button', { name: 'Sumar una unidad de Cilindro' })
        expect(boton).toBeDisabled()
        await userEvent.click(boton)
        expect(sumar).not.toHaveBeenCalled()
    })

    // El hook real conserva una selección aun cuando cambia el inventario
    // Incorrecta: La integración del hook con el control no debe presentar unidades imposibles
    // Prueba corregida: Reconciliar la cantidad cuando cae el stock y representar sin stock
    it('Incorrecta: El selector se reconcilia con el inventario que cae a cero durante la compra', async () => {
        const usuario = userEvent.setup()
        render(<SelectorConInventarioActualizable />)
        await usuario.click(screen.getByRole('button', { name: 'Sumar una unidad de Cilindro' }))
        expect(screen.getByRole('spinbutton', { name: 'Cantidad de Cilindro' })).toHaveValue(2)
        await usuario.click(screen.getByRole('button', { name: 'Agotar existencias' }))
        const cantidad = screen.getByRole('spinbutton', { name: 'Cantidad de Cilindro' })
        const maximo = Number(cantidad.getAttribute('max'))
        const minimo = Number(cantidad.getAttribute('min'))
        expect(Number(cantidad.value)).toBeLessThanOrEqual(maximo)
        expect(minimo).toBeLessThanOrEqual(maximo)
        expect(screen.getByRole('button', { name: 'Sumar una unidad de Cilindro' })).toBeDisabled()
    })
})
