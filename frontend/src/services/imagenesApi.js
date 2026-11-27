import { solicitar } from './api'

// Envía la imagen seleccionada al servidor.
export async function cargarImagen(archivo, perfil = false) {
    if (!archivo || !['image/jpeg', 'image/png'].includes(archivo.type) || archivo.size > 5 * 1024 * 1024) {
        throw new Error('Selecciona una imagen JPG o PNG de hasta 5 MB.')
    }
    const formulario = new FormData()
    formulario.append('archivo', archivo)
    let ruta = '/imagenes'
    if (perfil) {
        ruta = '/imagenes/perfil'
    }
    const respuesta = await solicitar(ruta, 'POST', formulario)
    return respuesta.ruta
}
