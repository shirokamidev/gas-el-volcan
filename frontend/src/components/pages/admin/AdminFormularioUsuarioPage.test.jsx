// Pruebas de la página completa a través de su contenedor real
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminFormularioUsuarioPage from './AdminFormularioUsuarioPage'

const datos = vi.hoisted(() => ({ usuarios: [], guardar: vi.fn(() => true) }))
vi.mock('../../../services/almacenamientoDatos', () => ({
    cargarUsuarios: () => datos.usuarios,
    guardarArreglo: (...args) => datos.guardar(...args)
}))
vi.mock('../../../utils/validacionesAdmin', () => ({
    validarUsuarioAdmin: () => ({})
}))
vi.mock('../../templates/LayoutAdmin', () => ({
    default: ({
        children
    }) => <main>{children}</main>
}))
vi.mock('../../organisms/AdminFormularioUsuario', () => ({ default: propiedades => <section>
    <output data-testid="error">{propiedades.error}</output>
    <button onClick={() => propiedades.cambiar('nombre', 'Elena Actualizada')}>Editar nombre</button>
    <button onClick={() => propiedades.cambiar('rut', '123456785')}>Editar RUT</button>
    <button onClick={propiedades.guardar}>Guardar usuario</button>
</section> }))

const cuenta = { id: 4, nombre: 'Elena', apellidoPaterno: 'Rojas', apellidoMaterno: '', rut: '123456785', correo: 'elena.rojas@gmail.com', telefono: '912345678', region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Los Puelches 120', rol: 'cliente', password: 'clave2026' }
function montar() {
    return render(<MemoryRouter initialEntries={['/admin/usuarios/editar/4']}><Routes>
        <Route path="/admin/usuarios/editar/:id" element={<AdminFormularioUsuarioPage edicion />} />
        <Route path="/admin/usuarios" element={<p>Usuarios actualizados</p>} />
    </Routes></MemoryRouter>)
}

describe('Integración de página: Actualización de cuentas y prevención de duplicados', () => {
    // Correcta: Editar un nombre no puede borrar la contraseña previa de una cuenta existente
    it('Correcta: Conserva la clave anterior al actualizar solo los datos del perfil', () => {
        datos.usuarios = [cuenta]
        datos.guardar.mockClear()
        montar()
        fireEvent.click(screen.getByText('Editar nombre'))
        fireEvent.click(screen.getByText('Guardar usuario'))
        expect(datos.guardar).toHaveBeenCalledWith('usuariosVolcan', [expect.objectContaining({ id: 4, nombre: 'Elena Actualizada', password: 'clave2026' })])
        expect(screen.getByText('Usuarios actualizados')).toBeInTheDocument()
    })

    // Incorrecta: La detección de RUT duplicados tiene que considerar la puntuación almacenada
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: Rechaza un RUT repetido aunque otra cuenta lo tenga con separadores', () => {
        datos.usuarios = [cuenta, { ...cuenta, id: 6, rut: '12.345.678-5', correo: 'patricia.gomez@gmail.com' }]
        datos.guardar.mockClear()
        montar()
        fireEvent.click(screen.getByText('Editar RUT'))
        fireEvent.click(screen.getByText('Guardar usuario'))
        expect(datos.guardar).not.toHaveBeenCalled()
    })
})
