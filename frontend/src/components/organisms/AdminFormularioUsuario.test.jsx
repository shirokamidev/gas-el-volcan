import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminFormularioUsuario from './AdminFormularioUsuario'
import AdminFormularioUsuarioContainer from '../../containers/AdminFormularioUsuarioContainer'
import { validarUsuarioAdmin } from '../../utils/validacionesAdmin'

vi.mock('../templates/LayoutAdmin', () => ({
    default: ({ children }) => <main>{children}</main>
}))

const datosBase = {
    rut: '', nombre: '', apellidoPaterno: '', apellidoMaterno: '',
    correo: '', telefono: '', region: '', comuna: '',
    direccion: '', rol: 'cliente', password: ''
}

const cuentaAntigua = {
    id: 4, rut: '12.345.678-5', nombre: 'Elena', apellidoPaterno: 'Rojas',
    apellidoMaterno: '', correo: 'antigua@gmail.com', telefono: '912345678',
    region: 'nuble', comuna: 'chillan', direccion: 'Calle Antiguo 123',
    rol: 'cliente', password: 'clave123'
}

describe('AdminFormularioUsuario', () => {
    beforeEach(() => localStorage.clear())

    // Correcta: Conserva opcional la contraseña al editar un usuario
    it('Correcta: Conserva opcional la contraseña al editar un usuario', () => {
        render(<MemoryRouter><AdminFormularioUsuario
            datos={datosBase} cambiar={vi.fn()} guardar={vi.fn(evento => evento.preventDefault())}
            errores={{}} error="" edicion={true}
        /></MemoryRouter>)
        expect(screen.getByLabelText(/Contraseña/)).not.toBeRequired()
        expect(screen.getByRole('button', { name: 'GUARDAR CAMBIOS' })).toBeInTheDocument()
        expect(screen.getByText('Solo correos con @duoc.cl, @profesor.duoc.cl y @gmail.com')).toBeInTheDocument()
    })

    // Un RUT heredado con puntos y guion identifica la misma persona que su
    // Incorrecta: Versión normalizada. Se prueba el guardado efectivo del formulario completo
    // Prueba corregida: Normalizar los RUT existentes antes de comprobar duplicados
    it('Incorrecta: El alta administrativa impide duplicar un RUT heredado con otro formato', () => {
        const usuarioNuevo = {
            ...datosBase,
            rut: '123456785', nombre: 'Elena duplicada', apellidoPaterno: 'Rojas',
            correo: 'javier.morales@gmail.com', telefono: '912345678',
            region: 'nuble', comuna: 'chillan', direccion: 'Calle Nueva 125',
            password: 'clave123'
        }
        // Precondición: todos los campos nuevos son válidos. Una validación
        // Ajena a los duplicados no debe hacer pasar este test por accidente
        expect(validarUsuarioAdmin(usuarioNuevo, false)).toEqual({})
        localStorage.setItem('usuariosVolcan', JSON.stringify([cuentaAntigua]))
        render(<MemoryRouter><AdminFormularioUsuarioContainer /></MemoryRouter>)
        const escribir = (etiqueta, valor) => {
            fireEvent.change(screen.getByRole('textbox', { name: etiqueta }), { target: { value: valor } })
        }
        escribir('RUT', usuarioNuevo.rut)
        escribir('Nombre', usuarioNuevo.nombre)
        escribir('Apellido paterno', usuarioNuevo.apellidoPaterno)
        escribir('Correo electrónico', usuarioNuevo.correo)
        escribir('Teléfono', usuarioNuevo.telefono)
        escribir('Dirección', usuarioNuevo.direccion)
        fireEvent.change(screen.getByRole('combobox', { name: 'Región' }), { target: { value: usuarioNuevo.region } })
        fireEvent.change(screen.getByRole('combobox', { name: 'Comuna' }), { target: { value: usuarioNuevo.comuna } })
        // El asterisco de obligatoriedad forma parte de la etiqueta visual
        const campoPassword = screen.getByLabelText(/Contraseña/i)
        fireEvent.change(campoPassword, { target: { value: usuarioNuevo.password } })
        expect(campoPassword).toHaveValue(usuarioNuevo.password)
        fireEvent.click(screen.getByRole('button', { name: 'CREAR USUARIO' }))

        const guardados = JSON.parse(localStorage.getItem('usuariosVolcan'))
        const normalizarRut = rut => rut.replace(/[.\-]/g, '').toUpperCase()
        const mismoRut = guardados.filter(usuario => normalizarRut(usuario.rut) === usuarioNuevo.rut)
        // El RUT es una identidad única, sin importar si el registro anterior
        // Conserva puntos y guion. Se verifica lo persistido por el container
        expect(mismoRut).toHaveLength(1)
        expect(guardados).toHaveLength(1)
        expect(guardados[0].id).toBe(cuentaAntigua.id)
    })
})
