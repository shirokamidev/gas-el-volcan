import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import PedidoConfirmadoContainer from './PedidoConfirmadoContainer'

const datos = vi.hoisted(() => ({ ordenes: [], usuario: { id: 1 }, numero: 'GV-684219-572361' }))
vi.mock('react-router-dom', async importar => ({
    ...(await importar()),
    useParams: () => ({
        numero: datos.numero
    })
}))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: datos.ordenes
    })
}))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: datos.usuario
    })
}))
vi.mock('../components/organisms/ConfirmacionContenido', () => ({
    default: propiedades => <output>Comprobante {propiedades.numero}</output>
}))

describe('Consulta privada del comprobante de compra', () => {
    // Correcta: El folio por sí solo no autoriza a consultar compras de otras cuentas
    it('Correcta: Muestra un comprobante únicamente al titular del pedido', () => {
        datos.usuario = { id: 1 }
        datos.ordenes = [{ numero: 'GV-684219-572361', usuarioId: 1, total: 20000 }, { numero: 'GV-646392-931565', usuarioId: 2, total: 30000 }]
        render(<MemoryRouter><PedidoConfirmadoContainer /></MemoryRouter>)
        expect(screen.getByText('Comprobante GV-684219-572361')).toBeInTheDocument()
        expect(screen.queryByText('Comprobante GV-646392-931565')).not.toBeInTheDocument()
    })

    // Incorrecta: Los pedidos antiguos sin usuarioId no deberían quedar expuestos por un folio adivinable
    // Prueba corregida: Validar el identificador recuperado antes de guardar y conservar su unicidad
    it('Incorrecta: Reconoce identificadores equivalentes de titulares en registros heredados', () => {
        datos.usuario = { id: '1' }
        datos.ordenes = [{ numero: 'GV-684219-572361', usuarioId: 1 }]
        render(<MemoryRouter><PedidoConfirmadoContainer /></MemoryRouter>)
        expect(screen.getByText('Comprobante GV-684219-572361')).toBeInTheDocument()
    })
})
