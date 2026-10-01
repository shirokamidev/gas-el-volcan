import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { cargarUsuarios, guardarArreglo } from '../services/almacenamientoDatos'
import { validarUsuarioAdmin } from '../utils/validacionesAdmin'
import { normalizarRut } from '../utils/validacionesPedidos'
import AdminFormularioUsuario from '../components/organisms/AdminFormularioUsuario'
import LayoutAdmin from '../components/templates/LayoutAdmin'

const inicial = {
    rut: '', nombre: '', apellidoPaterno: '', apellidoMaterno: '', correo: '', telefono: '',
    region: '', comuna: '', direccion: '', rol: 'cliente', password: ''
}

// La creación y la edición comparten la validación de todos los campos
function AdminFormularioUsuarioContainer({ edicion = false }) {
    const { id } = useParams()
    const navegar = useNavigate()
    const usuarios = cargarUsuarios()
    const seleccionado = usuarios.find(item => item && item.id === Number(id))
    let rutInicial = ''
    if (seleccionado) rutInicial = seleccionado.rut
    const [datos, setDatos] = useState(() => {
        if (edicion && seleccionado) return { ...seleccionado, password: '' }
        return { ...inicial }
    })
    const [errores, setErrores] = useState({})
    const [errorGeneral, setErrorGeneral] = useState('')

    function cambiar(campo, valor) {
        const actualizados = { ...datos, [campo]: valor }
        if (campo === 'region') actualizados.comuna = ''
        setDatos(actualizados)
        const resultado = validarUsuarioAdmin(actualizados, edicion, rutInicial)
        setErrores(actual => ({ ...actual, [campo]: resultado[campo] || '' }))
        setErrorGeneral('')
    }

    function guardar(evento) {
        evento.preventDefault()
        const resultado = validarUsuarioAdmin(datos, edicion, rutInicial)
        setErrores(resultado)
        if (Object.values(resultado).some(Boolean)) {
            setErrorGeneral('Revisa los campos marcados antes de guardar.')
            return
        }

        const repetido = usuarios.some(item => {
            if (!item) return false
            if (edicion && seleccionado && item.id === seleccionado.id) return false
            return normalizarRut(item.rut) === normalizarRut(datos.rut) ||
                String(item.correo || '').toLowerCase() === datos.correo.trim().toLowerCase()
        })
        if (repetido) {
            setErrorGeneral('El RUT o correo ya está registrado.')
            return
        }

        let identificador = Math.max(0, ...usuarios.filter(Boolean).map(item => Number(item.id)).filter(Number.isSafeInteger)) + 1
        if (edicion) identificador = seleccionado.id
        const usuario = {
            ...datos,
            id: identificador,
            rut: datos.rut.trim().toUpperCase(),
            correo: datos.correo.trim().toLowerCase()
        }
        if (edicion && !datos.password.trim()) {
            delete usuario.password
            if ('password' in seleccionado) usuario.password = seleccionado.password
        }

        let actualizados = [...usuarios, usuario]
        if (edicion) {
            actualizados = usuarios.map(item => {
                if (item.id === identificador) return usuario
                return item
            })
        }
        if (!guardarArreglo('usuariosVolcan', actualizados)) {
            setErrorGeneral('No fue posible guardar el usuario en este navegador.')
            return
        }
        navegar('/admin/usuarios')
    }

    if (edicion && !seleccionado) {
        return <LayoutAdmin titulo="Usuario no encontrado" descripcion="La cuenta solicitada no existe."><p>Vuelve al listado de usuarios.</p></LayoutAdmin>
    }

    let titulo = 'Crear Nuevo Usuario'
    if (edicion) titulo = 'Editar Usuario'
    return (
        <LayoutAdmin titulo={titulo} descripcion="Datos de contacto, dirección y perfil de acceso.">
            <AdminFormularioUsuario datos={datos} cambiar={cambiar} guardar={guardar} errores={errores} error={errorGeneral} edicion={edicion} />
        </LayoutAdmin>
    )
}

export default AdminFormularioUsuarioContainer
