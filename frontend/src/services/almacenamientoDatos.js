import productos from './productosApi'
import usuarios, { establecerDatos as establecerUsuarios } from './usuariosApi'
import { solicitar } from './api'

// Obtiene los productos cargados desde la API
export function cargarProductos() {
    return [...productos]
}

// Obtiene los usuarios cargados desde la API
export function cargarUsuarios() {
    return [...usuarios]
}

// Consulta los usuarios y actualiza los datos en memoria
export async function actualizarUsuarios() {
    const datos = await solicitar('/accesos/usuarios')
    establecerUsuarios(datos)
    return datos
}

// Registra o actualiza un usuario mediante la API
export async function guardarUsuario(usuario, edicion) {
    let ruta = '/accesos/usuarios'
    let metodo = 'POST'
    if (edicion) {
        ruta += `/${usuario.id}`
        metodo = 'PUT'
    }
    await solicitar(ruta, metodo, usuario)
    await actualizarUsuarios()
}

// Elimina un usuario y vuelve a consultar el listado
export async function eliminarUsuario(id) {
    await solicitar(`/accesos/usuarios/${id}`, 'DELETE')
    return actualizarUsuarios()
}

// Obtiene el límite de stock crítico del producto
export function obtenerLimiteCritico(producto) {
    if (Number.isSafeInteger(producto.stockCritico) && producto.stockCritico >= 0) {
        return producto.stockCritico
    }
    return 0
}
