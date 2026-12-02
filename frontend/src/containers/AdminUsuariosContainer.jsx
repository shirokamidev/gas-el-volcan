import { useMemo, useState } from 'react'
import AdminTablaUsuarios from '../components/organisms/AdminTablaUsuarios'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { cargarUsuarios, eliminarUsuario } from '../services/almacenamientoDatos'
import { normalizarTexto } from '../utils/normalizarTexto'
import { useAuth } from '../hooks/useAuth'

// Búsqueda y acciones de usuarios
function AdminUsuariosContainer() {
    const [usuarios, setUsuarios] = useState(cargarUsuarios)
    const [buscar, setBuscar] = useState('')
    const { usuarioActual } = useAuth()
    const filtrados = useMemo(() => usuarios.filter(item => item && normalizarTexto(`${item.nombre} ${item.apellidoPaterno} ${item.rut} ${item.correo}`).includes(normalizarTexto(buscar))), [usuarios, buscar])
    async function eliminar(id, nombre) {
        if (!usuarioActual || usuarioActual.rol !== 'administrador') return
        if (usuarioActual.id === id) {
            window.alert('No puedes eliminar la cuenta que está utilizando el panel.')
            return
        }
        if (!window.confirm(`¿Eliminar el usuario ${nombre}?`)) return
        try {
            setUsuarios(await eliminarUsuario(id))
        } catch (error) {
            window.alert(error.message)
        }
    }
    return <LayoutAdmin titulo="Lista de Usuarios" descripcion="Administra los datos y roles de las cuentas registradas."><AdminTablaUsuarios usuarios={filtrados} buscar={buscar} setBuscar={setBuscar} eliminar={eliminar} /></LayoutAdmin>
}
export default AdminUsuariosContainer
