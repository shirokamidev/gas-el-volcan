import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import Home from '../pages/publicas/Home'

vi.mock('../../context/ProductosContext', () => ({
    useProductos: () => ({ productos: [] })
}))
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import LayoutPublico from './LayoutPublico'
describe('LayoutPublico', () => {
    // Correcta: La vista pública debe conservar cabecera y pie sin consultar servicios
    it('Correcta: Compone header, contenido y footer recibidos sin consultar red', () => {
        render(<LayoutPublico header={<header>Gas El Volcán</header>} footer={<footer>Contacto</footer>}><main>Inicio</main></LayoutPublico>)
        expect(screen.getByRole('banner')).toHaveTextContent('Gas El Volcán')
        expect(screen.getByRole('contentinfo')).toHaveTextContent('Contacto')
    })

    // Incorrecta: Inicio usa secciones reales y debe seguir exponiendo una única región principal
    // Prueba corregida: Definir main en el límite adecuado, sin duplicarlo en las demás vistas
    it('Incorrecta: Expone el contenido principal accesible al cargar la portada real', () => {
        render(
            <MemoryRouter>
                <LayoutPublico header={<header>Tienda</header>} footer={<footer>Contacto</footer>}>
                    <Home />
                </LayoutPublico>
            </MemoryRouter>
        )
        expect(screen.getAllByRole('main')).toHaveLength(1)
        expect(screen.getByRole('main')).toHaveTextContent('Gas confiable a tu puerta.')
    })
})
