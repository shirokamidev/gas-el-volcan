// El servidor verifica la sesión y sus permisos en cada operación protegida.
export function esAdministradorRegistrado(usuario) {
    return Boolean(usuario && usuario.rol === 'administrador')
}
