import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminOrdenesContainer from './AdminOrdenesContainer'

const funciones = vi.hoisted(() => ({ cambiarEstado: vi.fn(() => true), ordenes: [{ numero: 'GV-706550-630663', cliente: 'Ana Soto', rut: '123456785', etapa: 0 }] }))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: funciones.ordenes,
        cambiarEstado: funciones.cambiarEstado
    })
}))
vi.mock('../components/organisms/AdminOrdenesContenido', () => ({ default: ({ filtradas, setBusqueda, actualizar, mensaje }) => <section>
    <input aria-label="Buscar pedidos" onChange={evento => setBusqueda(evento.target.value)} />
    {filtradas.map(orden => <button key={orden.numero} onClick={() => actualizar(orden, '2')}>{orden.cliente}</button>)}
    <button onClick={() => actualizar(funciones.ordenes[0], '99')}>Aplicar estado inválido</button>
    <p role="status">{mensaje}</p>
</section> }))

describe('Filtrado y transición de órdenes administrativas', () => {
    // Correcta: La búsqueda conserva el pedido exacto y registra un estado válido
    it('Correcta: Filtra por RUT y permite avanzar un despacho existente', async () => {
        funciones.cambiarEstado.mockClear()
        render(<AdminOrdenesContainer />)
        await userEvent.type(screen.getByRole('textbox', { name: 'Buscar pedidos' }), '123456785')
        await userEvent.click(screen.getByRole('button', { name: 'Ana Soto' }))
        expect(funciones.cambiarEstado).toHaveBeenCalledWith('GV-706550-630663', expect.any(String), 2)
        expect(screen.getByRole('status')).toHaveTextContent('GV-706550-630663')
    })

    // Incorrecta: Los estados que no existen no deberían enviarse al almacenamiento
    // Prueba corregida: Comprobar que la etapa exista en el catálogo de estados antes de guardar el cambio
    it('Incorrecta: Rechaza una etapa desconocida antes de actualizar la orden', async () => {
        funciones.cambiarEstado.mockClear()
        render(<AdminOrdenesContainer />)
        await userEvent.click(screen.getByRole('button', { name: 'Aplicar estado inválido' }))
        expect(funciones.cambiarEstado).not.toHaveBeenCalled()
    })
})
