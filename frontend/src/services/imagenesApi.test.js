import { describe, it, expect, vi } from 'vitest'
import { cargarImagen } from './imagenesApi'
import { solicitar } from './api'

vi.mock('./api', () => ({ solicitar: vi.fn() }))

describe('Carga de imágenes', () => {
    // Correcta: Envía el archivo seleccionado mediante el formulario multipart
    it('Correcta: Carga una imagen PNG', async () => {
        solicitar.mockResolvedValue({ ruta: '/api/v1/imagenes/imagen.png' })
        const archivo = new File(['imagen'], 'producto.png', { type: 'image/png' })
        expect(await cargarImagen(archivo)).toBe('/api/v1/imagenes/imagen.png')
        expect(solicitar.mock.calls[0][0]).toBe('/imagenes')
        expect(solicitar.mock.calls[0][1]).toBe('POST')
        expect(solicitar.mock.calls[0][2].get('archivo')).toBe(archivo)
    })

    // Correcta: Utiliza la ruta de fotografías para la cuenta autenticada
    it('Correcta: Carga una fotografía de perfil', async () => {
        solicitar.mockClear()
        solicitar.mockResolvedValue({ ruta: '/api/v1/imagenes/perfil-2-imagen.jpg' })
        const archivo = new File(['imagen'], 'perfil.jpg', { type: 'image/jpeg' })
        expect(await cargarImagen(archivo, true)).toBe('/api/v1/imagenes/perfil-2-imagen.jpg')
        expect(solicitar.mock.calls[0][0]).toBe('/imagenes/perfil')
        expect(solicitar.mock.calls[0][2].get('archivo')).toBe(archivo)
    })

    // Incorrecta: No se deben cargar archivos de otro tipo
    // Prueba corregida: Valida el tipo antes de enviar el formulario
    it('Incorrecta: Rechaza un archivo de texto', async () => {
        solicitar.mockClear()
        const archivo = new File(['texto'], 'archivo.txt', { type: 'text/plain' })
        await expect(cargarImagen(archivo)).rejects.toThrow('Selecciona una imagen JPG o PNG')
        expect(solicitar).not.toHaveBeenCalled()
    })
})
