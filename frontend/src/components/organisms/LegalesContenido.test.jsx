import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LegalesContenido from './LegalesContenido'
import legalesData from '../../data/legalesData'

describe('Publicación de términos y política de privacidad', () => {
    // Correcta: Ambos documentos tienen que conservar sus apartados y anclas de navegación pública
    it('Correcta: Publica las condiciones y privacidad sin omitir secciones del contenido', () => {
        render(<MemoryRouter><LegalesContenido /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: legalesData[0].titulo })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: legalesData[1].titulo })).toBeInTheDocument()
        expect(document.getElementById('terminos')).toBeInTheDocument()
        expect(document.getElementById('privacidad')).toBeInTheDocument()
        expect(document.getElementById('terminos').textContent).toContain('Las opciones disponibles se indican durante el proceso de compra.')
        expect(document.querySelector('main').textContent).toContain('Los mapas permiten consultar los puntos de atención')
        expect(document.querySelector('main').textContent).not.toMatch(/Amazon Web Services|AWS|Vitest|Spring Boot/)
    })

    // Incorrecta: Si un bloque de texto fue dañado, la política vigente no debería desaparecer por completo
    // Prueba corregida: Omitir los registros nulos y continuar el recorrido con los datos válidos
    it('Incorrecta: Recupera apartados válidos aunque exista un fragmento legal nulo', () => {
        const original = legalesData[0].partes
        legalesData[0].partes = [null, ...original]
        try {
            render(<MemoryRouter><LegalesContenido /></MemoryRouter>)
            expect(screen.getByRole('heading', { name: legalesData[0].titulo })).toBeInTheDocument()
        } finally {
            legalesData[0].partes = original
        }
    })
})
