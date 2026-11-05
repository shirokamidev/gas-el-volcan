import { cargarUsuarios } from '../services/almacenamientoDatos'

// Comprueba que el rol indicado por la sesión coincida con la cuenta local.
// Esta revisión no reemplaza la autorización de un servidor.
export function esAdministradorRegistrado(usuario) {
    if (!usuario || usuario.rol !== 'administrador') return false
    return cargarUsuarios().some(cuenta =>
        cuenta && String(cuenta.id) === String(usuario.id) && cuenta.rol === 'administrador'
    )
}
