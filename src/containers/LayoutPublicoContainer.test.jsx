import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import LayoutPublicoContainer from './LayoutPublicoContainer'

vi.mock('./NavBarContainer', () => ({
    default: function NavegacionSimulada() {
        return <nav aria-label="Navegación de prueba">Catálogo</nav>
    }
}))

vi.mock('../components/organisms/Footer', () => ({
    default: function FooterSimulado() {
        return <footer>Información de atención</footer>
    }
}))

describe('Composición del layout y región principal del sitio', () => {
    // Correcta: El layout reúne el encabezado corporativo, la navegación y el pie sin duplicar contenido
    it('Correcta: Conserva las vías de atención y la vista pública dentro del layout', () => {
        render(
            <LayoutPublicoContainer>
                <main><h1>Catálogo público</h1></main>
            </LayoutPublicoContainer>
        )
        expect(screen.getByText('800 50 9000')).toBeInTheDocument()
        expect(screen.getByText('800 50 9111')).toBeInTheDocument()
        expect(screen.getByRole('navigation', { name: 'Navegación de prueba' })).toBeInTheDocument()
        expect(screen.getByRole('main')).toHaveTextContent('Catálogo público')
        expect(screen.getByText('Información de atención')).toBeInTheDocument()
    })

    // Incorrecta: Una vista pública debe tener un área principal accesible aunque su contenido no la declare
    // Prueba corregida: Definir una región principal en el layout cuando la página no proporciona una
    it('Incorrecta: Reconoce una región principal en las vistas con contenido sin etiqueta', () => {
        render(<LayoutPublicoContainer><section>Contenido sin región principal</section></LayoutPublicoContainer>)
        expect(screen.getByRole('main')).toHaveTextContent('Contenido sin región principal')
    })
})
