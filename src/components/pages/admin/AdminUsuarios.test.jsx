import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminUsuarios from './AdminUsuarios'

const datos = vi.hoisted(() => ({ usuarios: [], guardar: vi.fn(() => true), usuario: { id: 1, rol: 'administrador' } }))
vi.mock('../../../services/almacenamientoDatos', () => ({
    cargarUsuarios: () => datos.usuarios,
    guardarArreglo: (...args) => datos.guardar(...args)
}))
vi.mock('../../../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: datos.usuario
    })
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children,
        titulo
    }) => <main><h1>{titulo}</h1>{children}</main>
}))

const cuentas = [
    { id: 1, nombre: 'Administrador', apellidoPaterno: 'Principal', rut: '123456785', correo: 'administracion.volcan@gmail.com', telefono: '912345678', rol: 'administrador' },
    { id: 2, nombre: 'María', apellidoPaterno: 'Soto', rut: '176543219', correo: 'maria.soto@gmail.com', telefono: '987654321', rol: 'cliente' }
]

describe('Página de usuarios, búsqueda y protección del titular del panel', () => {
    // Correcta: No se elimina al administrador conectado y el filtro de cuentas conserva las acciones del usuario
    it('Correcta: Busca por nombre y protege la cuenta utilizada para administrar', () => {
        datos.usuarios = cuentas
        datos.usuario = { id: 1, rol: 'administrador' }
        datos.guardar.mockClear()
        vi.stubGlobal('alert', vi.fn())
        render(<MemoryRouter><AdminUsuarios /></MemoryRouter>)
        fireEvent.click(screen.getByRole('button', { name: 'Eliminar Administrador' }))
        expect(datos.guardar).not.toHaveBeenCalled()
        fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar usuario' }), { target: { value: 'maría' } })
        expect(screen.getByText('María Soto')).toBeInTheDocument()
        expect(screen.queryByText('Administrador Principal')).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Historial de compras de María' })).toBeInTheDocument()
    })

    // Incorrecta: Una cuenta sin datos de identificación no debe impedir consultar las restantes
    // Prueba corregida: Aislar usuarios nulos antes de construir las filas de búsqueda y las acciones
    it('Incorrecta: Mantiene visibles las cuentas válidas frente a un usuario nulo', () => {
        datos.usuarios = [null, cuentas[1]]
        expect(() => render(<MemoryRouter><AdminUsuarios /></MemoryRouter>)).not.toThrow()
        expect(screen.getByText('María Soto')).toBeInTheDocument()
    })
})
