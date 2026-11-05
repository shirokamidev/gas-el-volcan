import productosData from '../data/productosData'
import usuariosData from '../data/usuariosData'

// Recupera arreglos guardados sin reemplazar los datos iniciales del catálogo
export function leerArreglo(clave, datosIniciales) {
    try {
        const texto = localStorage.getItem(clave)
        if (!texto) return [...datosIniciales]
        const datos = JSON.parse(texto)
        if (Array.isArray(datos)) return datos
    } catch (error) {
        console.warn('No se pudieron recuperar los datos de', clave, error)
    }
    return [...datosIniciales]
}

// Conserva los cambios realizados desde la administración
export function guardarArreglo(clave, datos) {
    try {
        localStorage.setItem(clave, JSON.stringify(datos))
        return true
    } catch (error) {
        console.warn('No se pudieron guardar los datos de', clave, error)
        return false
    }
}

export function cargarProductos() {
    const datos = leerArreglo('productosVolcan', productosData)
    return datos.map(producto => {
        const actualizado = { ...producto }
        if (!Number.isSafeInteger(actualizado.stock) || actualizado.stock < 0) {
            actualizado.stock = 0
        }
        if (actualizado.imagen && actualizado.imagen.startsWith('assets/images/')) {
            actualizado.imagen = actualizado.imagen.replace('assets/images/', '/images/')
        }
        if (!Number.isSafeInteger(actualizado.stockCritico) || actualizado.stockCritico < 0) {
            const inicial = productosData.find(item => item.id === actualizado.id)
            actualizado.stockCritico = 0
            if (inicial && Number.isSafeInteger(inicial.stockCritico)) {
                actualizado.stockCritico = inicial.stockCritico
            }
        }
        if (!actualizado.imagen) actualizado.imagen = '/images/productos/sin-imagen.svg'
        return actualizado
    })
}

export function cargarUsuarios() {
    const usuarios = leerArreglo('usuariosVolcan', usuariosData)
    let cambio = false
    const corregidos = usuarios.map(usuario => {
        if (usuario.id === 3 && usuario.correo === 'csoto.miranda@gmail.com' && usuario.rut === '225810295') {
            cambio = true
            return { ...usuario, rut: '22581029K' }
        }
        return usuario
    })
    if (cambio) guardarArreglo('usuariosVolcan', corregidos)
    return corregidos.map(usuario => {
        const actualizado = { ...usuario }
        if (typeof actualizado.novedades !== 'boolean') actualizado.novedades = localStorage.getItem(`novedadesVolcan-${usuario.id}`) === 'si'
        if (actualizado.id === 1 && actualizado.correo === 'roc.contreras@profesor.duoc.cl' && !Object.hasOwn(actualizado, 'imagenUsuario')) actualizado.imagenUsuario = '/images/perfiles/rocio.jpg'
        return actualizado
    })
}

export function obtenerLimiteCritico(producto) {
    if (Number.isSafeInteger(producto.stockCritico) && producto.stockCritico >= 0) return producto.stockCritico
    return 0
}
