import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import AdminUsuariosContainer from './AdminUsuariosContainer'

const datos = vi.hoisted(() => ({ usuarios: [], guardar: vi.fn(() => true), usuario: { id: 1, rol: 'administrador' } }))
vi.mock('../services/almacenamientoDatos', () => ({
    cargarUsuarios: () => datos.usuarios,
    guardarArreglo: (...args) => datos.guardar(...args)
}))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: datos.usuario
    })
}))
vi.mock('../components/templates/LayoutAdmin', () => ({
    default: ({
        children
    }) => <main>{children}</main>
}))
vi.mock('../components/organisms/AdminTablaUsuarios', () => ({ default: propiedades => <section>
    <output data-testid="usuarios">{JSON.stringify(propiedades.usuarios)}</output>
    <button onClick={() => propiedades.setBuscar('maria')}>Buscar por nombre</button>
    <button onClick={() => propiedades.setBuscar('sin coincidencias')}>Buscar sin resultados</button>
    <button onClick={() => propiedades.setBuscar('')}>Ver todas las cuentas</button>
    <button onClick={() => propiedades.eliminar(1, 'Administrador')}>Borrar sesión actual</button>
    <button onClick={() => propiedades.eliminar(2, 'María Soto')}>Borrar cliente</button>
</section> }))

describe('Búsqueda de cuentas y preservación del administrador conectado', () => {
    // Correcta: El panel impide que el administrador se elimine y filtra sin modificar el registro
    it('Correcta: Busca usuarios por nombre y protege la sesión activa', () => {
        datos.usuarios = [{ id: 1, nombre: 'Administrador', apellidoPaterno: 'Principal', rut: '111', correo: 'administracion.volcan@gmail.com' }, { id: 2, nombre: 'María', apellidoPaterno: 'Soto', rut: '222', correo: 'maria.soto@gmail.com' }]
        datos.guardar.mockClear()
        vi.stubGlobal('alert', vi.fn())
        render(<AdminUsuariosContainer />)
        fireEvent.click(screen.getByText('Buscar por nombre'))
        expect(JSON.parse(screen.getByTestId('usuarios').textContent)).toHaveLength(1)
        fireEvent.click(screen.getByText('Borrar sesión actual'))
        expect(datos.guardar).not.toHaveBeenCalled()

        // Una búsqueda sin coincidencias no debe eliminar usuarios almacenados
        fireEvent.click(screen.getByText('Buscar sin resultados'))
        expect(JSON.parse(screen.getByTestId('usuarios').textContent)).toHaveLength(0)
        fireEvent.click(screen.getByText('Ver todas las cuentas'))
        expect(JSON.parse(screen.getByTestId('usuarios').textContent)).toHaveLength(2)

        // La cancelación de un borrado conserva ambas cuentas
        vi.stubGlobal('confirm', vi.fn(() => false))
        fireEvent.click(screen.getByText('Borrar cliente'))
        expect(datos.guardar).not.toHaveBeenCalled()

        // Un error al guardar también debe mantener el listado anterior
        vi.stubGlobal('confirm', vi.fn(() => true))
        datos.guardar.mockReturnValueOnce(false)
        fireEvent.click(screen.getByText('Borrar cliente'))
        expect(JSON.parse(screen.getByTestId('usuarios').textContent)).toHaveLength(2)
        datos.guardar.mockReturnValue(true)
        fireEvent.click(screen.getByText('Borrar cliente'))
        expect(datos.guardar).toHaveBeenCalledTimes(2)
        expect(JSON.parse(screen.getByTestId('usuarios').textContent)).toHaveLength(1)
        vi.unstubAllGlobals()
    })

    // Incorrecta: El listado no puede aceptar órdenes de borrado si la sesión pierde el rol administrativo
    // Prueba corregida: Validar el perfil activo antes de permitir acciones de administración
    it('Incorrecta: Impide eliminar otra cuenta cuando el usuario actual ya no es administrador', () => {
        datos.usuarios = [{ id: 1, nombre: 'Administrador', apellidoPaterno: 'Principal', rut: '111', correo: 'administracion.volcan@gmail.com' }, { id: 2, nombre: 'María', apellidoPaterno: 'Soto', rut: '222', correo: 'maria.soto@gmail.com' }]
        datos.guardar.mockClear()
        datos.usuario = { id: 1, rol: 'cliente' }
        vi.stubGlobal('confirm', vi.fn(() => true))
        render(<AdminUsuariosContainer />)
        fireEvent.click(screen.getByText('Borrar cliente'))
        expect(datos.guardar).not.toHaveBeenCalled()
    })
})
