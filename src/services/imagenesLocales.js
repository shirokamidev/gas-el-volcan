// Convierte una imagen válida en una dirección que puede conservarse localmente
export function cargarImagen(archivo) {
    if (!archivo || !['image/jpeg', 'image/png'].includes(archivo.type) || archivo.size > 5 * 1024 * 1024) {
        return Promise.reject(new Error('Selecciona una imagen JPG o PNG de hasta 5 MB.'))
    }
    return new Promise((resolver, rechazar) => {
        const lector = new FileReader()
        lector.onload = () => resolver(lector.result)
        lector.onerror = () => rechazar(new Error('No se pudo leer la imagen.'))
        lector.readAsDataURL(archivo)
    })
}
