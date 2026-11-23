import { Link } from 'react-router-dom'
import CampoAdmin from '../molecules/CampoAdmin'
import { regionesVolcan, diccionarioComunas } from '../../services/sucursalesApi'

const roles = [
    { valor: 'cliente', etiqueta: 'Cliente' },
    { valor: 'vendedor', etiqueta: 'Vendedor' },
    { valor: 'administrador', etiqueta: 'Administrador' }
]

// Campos de persona y dirección reutilizados en altas y ediciones
function AdminFormularioUsuario({ datos, cambiar, guardar, error, errores, edicion }) {
    const regiones = [
        { valor: '', etiqueta: 'Selecciona una región' },
        ...regionesVolcan.map(item => ({ valor: item.valor, etiqueta: item.texto }))
    ]
    const comunas = [
        { valor: '', etiqueta: 'Selecciona una comuna' },
        ...(diccionarioComunas[datos.region] || []).map(item => ({ valor: item.valor, etiqueta: item.texto }))
    ]

    let etiquetaPassword = 'Contraseña'
    if (edicion) {
        etiquetaPassword = 'Contraseña (Opcional)'
    }

    return (
        <form className="admin-tarjeta admin-formulario" onSubmit={guardar} noValidate>
            <div className="admin-formulario-grilla">
                <CampoAdmin etiqueta="RUT" nombre="rut" valor={datos.rut} cambiar={cambiar} error={errores.rut} />
                <CampoAdmin etiqueta="Nombre" nombre="nombre" valor={datos.nombre} cambiar={cambiar} error={errores.nombre} />
                <CampoAdmin etiqueta="Apellido paterno" nombre="apellidoPaterno" valor={datos.apellidoPaterno} cambiar={cambiar} error={errores.apellidoPaterno} />
                <CampoAdmin etiqueta="Apellido materno (Opcional)" nombre="apellidoMaterno" valor={datos.apellidoMaterno} cambiar={cambiar} obligatorio={false} error={errores.apellidoMaterno} />
                <CampoAdmin etiqueta="Correo electrónico" nombre="correo" autocompletar="section-nuevo-usuario email" valor={datos.correo} cambiar={cambiar} tipo="email" error={errores.correo} />
                <CampoAdmin etiqueta="Teléfono" nombre="telefono" valor={datos.telefono} cambiar={cambiar} tipo="tel" error={errores.telefono} />
                <CampoAdmin etiqueta="Región" nombre="region" valor={datos.region} cambiar={cambiar} opciones={regiones} error={errores.region} />
                <CampoAdmin etiqueta="Comuna" nombre="comuna" valor={datos.comuna} cambiar={cambiar} opciones={comunas} error={errores.comuna} />
                <CampoAdmin etiqueta="Dirección" nombre="direccion" autocompletar="section-nuevo-usuario street-address" valor={datos.direccion} cambiar={cambiar} error={errores.direccion} />
                <CampoAdmin etiqueta="Rol" nombre="rol" valor={datos.rol} cambiar={cambiar} opciones={roles} error={errores.rol} />
                <CampoAdmin etiqueta={etiquetaPassword} nombre="password" autocompletar="new-password" valor={datos.password} cambiar={cambiar} tipo="password" obligatorio={!edicion} detalle="En edición, déjala vacía para conservar la contraseña anterior" error={errores.password} />
            </div>
            {error && <p className="admin-error" role="alert">{error}</p>}
            <div className="admin-pie-formulario">
                <button type="submit" className="boton boton-naranja">{edicion && 'GUARDAR CAMBIOS'}{!edicion && 'CREAR USUARIO'}</button>
                <Link className="boton boton-borde-oscuro" to="/admin/usuarios">CANCELAR</Link>
            </div>
        </form>
    )
}

export default AdminFormularioUsuario
