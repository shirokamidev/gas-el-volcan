import AdminPerfilContenido from '../components/organisms/AdminPerfilContenido'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

// Datos y seguridad del administrador
function AdminPerfilContainer() {
    const { usuarioActual, actualizarPerfil, cambiarPassword } = useAuth()
    const [seccion, setSeccion] = useState('datos')
    function cambiarSeccion(valor) {
        if (valor !== 'datos' && valor !== 'seguridad') return
        setSeccion(valor)
    }
    let claseDatos = ''
    let claseSeguridad = ''
    if (seccion === 'datos') claseDatos = 'activo'
    if (seccion === 'seguridad') claseSeguridad = 'activo'
    return <AdminPerfilContenido usuarioActual={usuarioActual} actualizarPerfil={actualizarPerfil} cambiarPassword={cambiarPassword} seccion={seccion} setSeccion={cambiarSeccion} claseDatos={claseDatos} claseSeguridad={claseSeguridad} />
}
export default AdminPerfilContainer
