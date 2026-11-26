import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LegalesContenido from './LegalesContenido'

describe('Publicación de términos y política de privacidad', () => {
    // Correcta: Ambos documentos tienen que conservar sus apartados y anclas de navegación pública
    it('Correcta: Publica las condiciones y privacidad sin omitir secciones del contenido', () => {
        render(<MemoryRouter><LegalesContenido /></MemoryRouter>)
        expect(screen.getByRole('heading', { name: 'Términos y Condiciones de Uso' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Política de Privacidad y Tratamiento de Datos' })).toBeInTheDocument()
        expect(document.getElementById('terminos')).toBeInTheDocument()
        expect(document.getElementById('privacidad')).toBeInTheDocument()
        expect(document.getElementById('terminos').textContent).toContain('Las opciones disponibles se indican durante el proceso de compra.')
        expect(document.querySelector('main').textContent).toContain('Los mapas permiten consultar los puntos de atención')
        expect(document.querySelector('main').textContent).not.toMatch(/Amazon Web Services|AWS|Vitest|Spring Boot/)
    })

    // Incorrecta: El contenido legal no debe depender de una consulta al servidor
    // Prueba corregida: Verificar la publicación de ambos documentos sin solicitar la API
    it('Incorrecta: Mantiene disponibles los documentos sin datos del backend', () => {
        render(<MemoryRouter><LegalesContenido /></MemoryRouter>)
        expect(document.querySelectorAll('.bloque-legal')).toHaveLength(2)
    })
})
