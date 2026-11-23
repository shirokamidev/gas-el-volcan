import LayoutAdmin from '../templates/LayoutAdmin'
import FormularioPerfil from './FormularioPerfil'
import FormularioSeguridad from './FormularioSeguridad'

// Presentación de los datos del administrador y su configuración
function AdminPerfilContenido({
    usuarioActual, actualizarPerfil, cambiarPassword,
    seccion, setSeccion, claseDatos, claseSeguridad
}) {
    return (
        <LayoutAdmin
            titulo="Mi perfil"
            descripcion="Información y seguridad de tu cuenta de Gas El Volcán."
        >
            <div className="panel-nuevo admin-perfil">
                <nav className="admin-perfil-pestanas" aria-label="Opciones de mi perfil">
                    <button
                        type="button"
                        className={claseDatos}
                        onClick={() => setSeccion('datos')}
                    >
                        Datos personales
                    </button>
                    <button
                        type="button"
                        className={claseSeguridad}
                        onClick={() => setSeccion('seguridad')}
                    >
                        Contraseña y seguridad
                    </button>
                </nav>
                {seccion === 'datos' && (
                    <FormularioPerfil
                        key={usuarioActual && usuarioActual.id || "sin-sesion"}
                        usuario={usuarioActual || { nombre: "", apellidoPaterno: "", correo: "", rut: "" }}
                        alGuardar={actualizarPerfil}
                        administrativo={Boolean(usuarioActual && usuarioActual.rol === 'administrador')}
                    />
                )}
                {seccion === 'seguridad' && (
                    <FormularioSeguridad onCambiar={cambiarPassword} />
                )}
            </div>
        </LayoutAdmin>
    )
}

export default AdminPerfilContenido
