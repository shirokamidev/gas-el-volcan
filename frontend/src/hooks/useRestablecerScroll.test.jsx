import { describe, expect, it, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import useRestablecerScroll from './useRestablecerScroll'

describe('Desplazamiento y navegación por secciones', () => {
    // Correcta: Al entrar en una ruta nueva se debe empezar desde el inicio de la pantalla
    it('Correcta: Restablece el scroll y recupera la configuración al salir', () => {
        const desplazamiento = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
        const anterior = window.history.scrollRestoration
        const { unmount } = renderHook(() => useRestablecerScroll(), {
            wrapper: ({ children }) => <MemoryRouter initialEntries={['/productos']}>{children}</MemoryRouter>
        })
        expect(desplazamiento).toHaveBeenCalledWith(0, 0)
        expect(window.history.scrollRestoration).toBe('manual')
        unmount()
        expect(window.history.scrollRestoration).toBe(anterior)
        desplazamiento.mockRestore()

        // Comprueba también los enlaces a una sección que ya existe en la página
        const seccion = document.createElement('section')
        seccion.id = 'seccion-principal'
        seccion.scrollIntoView = vi.fn()
        document.body.appendChild(seccion)
        const navegacion = renderHook(() => useRestablecerScroll(), {
            wrapper: ({ children }) => (
                <MemoryRouter initialEntries={['/productos#seccion-principal']}>
                    {children}
                </MemoryRouter>
            )
        })
        expect(seccion.scrollIntoView).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' })
        navegacion.unmount()
        seccion.remove()

        // La ruta puede estar montada antes de que aparezca su sección de destino
        const diferida = renderHook(() => useRestablecerScroll(), {
            wrapper: ({ children }) => (
                <MemoryRouter initialEntries={['/productos#detalle-tardio']}>
                    {children}
                </MemoryRouter>
            )
        })
        const seccionTardia = document.createElement('section')
        seccionTardia.id = 'detalle-tardio'
        seccionTardia.scrollIntoView = vi.fn()
        const raizObservada = document.getElementById('root') || document.body
        raizObservada.appendChild(seccionTardia)
        return Promise.resolve().then(() => {
            expect(seccionTardia.scrollIntoView).toHaveBeenCalled()
            diferida.unmount()
            seccionTardia.remove()
        })
    })

    // Incorrecta: Un enlace guardado con escape incompleto no debe hacer caer la navegación
    // Prueba corregida: Validar los datos recuperados y separar las entradas dañadas sin interrumpir las válidas
    it('Incorrecta: Tolera un fragmento URL corrupto sin interrumpir la pantalla', () => {
        renderHook(() => useRestablecerScroll(), {
            wrapper: ({ children }) => <MemoryRouter initialEntries={['/productos#%E0%A4%A']}>{children}</MemoryRouter>
        })
        expect(document.body).toBeInTheDocument()
    })
})
