import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminHistorialUsuarioContainer from './AdminHistorialUsuarioContainer'

const registros = vi.hoisted(() => ({
    usuarios: [{ id: 1, nombre: 'Ana', apellidoPaterno: 'Soto', correo: 'ana.martinez@gmail.com', rut: '123456785' }],
    ordenes: []
}))
vi.mock('../services/almacenamientoDatos', () => ({
    cargarUsuarios: () => registros.usuarios
}))
vi.mock('../context/OrdenesContext', () => ({
    useOrdenes: () => ({
        ordenes: registros.ordenes
    })
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        titulo,
        children
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

const pedido = { numero: 'GV-509996-691648', usuarioId: 1, rut: '123456785', correo: 'ana.martinez@gmail.com', fecha: '2026-10-27T10:00:00', estado: 'Entregado', total: 25000 }
function mostrar(id = 1) {
    render(<MemoryRouter initialEntries={['/admin/usuarios/' + id + '/historial']}><Routes>
        <Route path="/admin/usuarios/:id/historial" element={<AdminHistorialUsuarioContainer />} />
    </Routes></MemoryRouter>)
}

describe('Aislamiento del historial de usuarios', () => {
    // Correcta: El historial reúne las compras de un usuario mediante su identificación
    it('Correcta: Muestra las órdenes de la cuenta sin revelar otros clientes', () => {
        registros.ordenes = [pedido, { ...pedido, numero: 'GV-220049-927231', usuarioId: 2, rut: '999999999', correo: 'patricia.gomez@gmail.com' }]
        mostrar()
        expect(screen.getByText('GV-509996-691648')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver comprobante de GV-509996-691648' })).toHaveAttribute('href', '/admin/pedidos/GV-509996-691648/boleta?desde=historial&usuario=1')
        expect(screen.queryByText('GV-220049-927231')).not.toBeInTheDocument()
        cleanup()
        registros.ordenes = []
        mostrar()
        expect(screen.getByText('Este usuario todavía no tiene compras registradas.')).toBeInTheDocument()
        cleanup()
        mostrar(999)
        expect(screen.getByRole('heading', { name: 'Usuario no encontrado' })).toBeInTheDocument()
    })

    // Incorrecta: Un identificador ajeno debe prevalecer ante un RUT antiguo duplicado
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: No atribuye compras de otra cuenta por coincidencias de RUT heredadas', () => {
        registros.ordenes = [pedido, { ...pedido, numero: 'GV-712139-265539', usuarioId: 2, correo: 'patricia.gomez@gmail.com' }]
        mostrar()
        expect(screen.queryByText('GV-712139-265539')).not.toBeInTheDocument()
    })
})
