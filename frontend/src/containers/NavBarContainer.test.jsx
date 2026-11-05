import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import NavBarContainer from './NavBarContainer'

vi.mock('../context/CarritoContext', () => ({
    useCarrito: () => ({
        totalItems: 3
    })
}))
vi.mock('../hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: {
            id: 12,
            rol: 'cliente'
        },
        cerrarSesion: vi.fn()
    })
}))
vi.mock('../components/organisms/NavBar', () => ({ default: props => <nav>
    <span data-testid="cantidad">{props.totalItems}</span>
    <span data-testid="menu">{String(props.menuAbierto)}</span>
    <span data-testid="escritorio">{String(props.escritorioAmplio)}</span>
    <button onClick={() => props.setMenuAbierto(true)}>Abrir navegación</button>
    <button onClick={props.cerrarMenu}>Navegar a otra página</button>
</nav> }))

describe('Navegación adaptativa y bloqueo de desplazamiento', () => {
    // Correcta: Un menú desplegado en celular bloquea el fondo y libera el scroll al cerrarse
    it('Correcta: Sincroniza el carrito y restablece el desplazamiento al navegar', () => {
        const { unmount } = render(<NavBarContainer />)
        expect(screen.getByTestId('cantidad')).toHaveTextContent('3')
        fireEvent.click(screen.getByText('Abrir navegación'))
        expect(screen.getByTestId('menu')).toHaveTextContent('true')
        fireEvent.click(screen.getByText('Navegar a otra página'))
        expect(screen.getByTestId('menu')).toHaveTextContent('false')

        const anchoAnterior = window.innerWidth
        for (const ancho of [1400, 1366, 1280, 1024, 992]) {
            Object.defineProperty(window, 'innerWidth', { configurable: true, value: ancho })
            fireEvent(window, new Event('resize'))
            expect(screen.getByTestId('escritorio')).toHaveTextContent('true')
        }
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 992 })
        fireEvent(window, new Event('resize'))
        expect(screen.getByTestId('escritorio')).toHaveTextContent('true')
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 991 })
        fireEvent(window, new Event('resize'))
        expect(screen.getByTestId('escritorio')).toHaveTextContent('false')
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: anchoAnterior })
        unmount()
        expect(document.body.style.overflow).toBe('')
    })

    // Incorrecta: El menú abierto sigue visible al presionar Escape
    // Prueba corregida: Cerrar el menú móvil con la tecla Escape para facilitar su uso con teclado
    it('Incorrecta: Cierra el menú móvil al presionar Escape', () => {
        render(<NavBarContainer />)
        fireEvent.click(screen.getByText('Abrir navegación'))
        fireEvent.keyDown(window, { key: 'Escape' })
        expect(screen.getByTestId('menu')).toHaveTextContent('false')
    })
})
