import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import AdminBoletaContainer from './AdminBoletaContainer'

const datos = vi.hoisted(() => ({ ordenes: [] }))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        titulo,
        children
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

const orden = { numero: 'GV-883186-571906', fecha: '2026-10-27T12:00:00', cliente: 'Juan Pérez', rut: '123456785', direccion: 'Calle Volcán 125', comuna: 'Chillán', medioPago: 'Pago al recibir', productos: [{ id: 1, nombre: 'Cilindro 5 kg', precio: 15000, cantidad: 1 }], subtotal: 15000, costoDespacho: 2500, total: 17500 }
function mostrar() {
    render(<MemoryRouter initialEntries={['/admin/pedidos/GV-883186-571906/boleta']}><Routes>
        <Route path="/admin/pedidos/:numero/boleta" element={<AdminBoletaContainer />} />
    </Routes></MemoryRouter>)
}

describe('Comprobante imprimible de una orden', () => {
    // Correcta: El comprobante mantiene los importes y permite solicitar una copia impresa
    it('Correcta: Presenta los datos registrados y habilita la impresión', async () => {
        datos.ordenes = [orden]
        const imprimir = vi.spyOn(window, 'print').mockImplementation(() => {})
        mostrar()
        expect(screen.getByText('Cilindro 5 kg')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'IMPRIMIR' }))
        expect(imprimir).toHaveBeenCalledTimes(1)
        imprimir.mockRestore()

        // Un folio eliminado debe mostrar un retorno seguro al listado administrativo
        cleanup()
        datos.ordenes = []
        mostrar()
        expect(screen.getByRole('heading', { name: 'Pedido no encontrado' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Volver a pedidos' })).toHaveAttribute('href', '/admin/pedidos')
    })

    // Incorrecta: Una orden con cantidades negativas nunca debe ofrecer un comprobante como válido
    // Prueba corregida: Rechazar comprobantes cuyos productos tengan cantidades negativas o no enteras
    it('Incorrecta: Impide imprimir un comprobante con unidades negativas', () => {
        datos.ordenes = [{ ...orden, productos: [{ ...orden.productos[0], cantidad: -2 }] }]
        mostrar()
        expect(screen.getByRole('button', { name: 'IMPRIMIR' })).toBeDisabled()
    })
})
