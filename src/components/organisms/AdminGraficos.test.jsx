import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import AdminGraficos from './AdminGraficos'

describe('Gráficos de inventario', () => {
    // Correcta: Los gráficos presentan cantidades y porcentajes calculados con los registros recibidos
    it('Correcta: Muestra las unidades y la distribución real del inventario', () => {
        render(<AdminGraficos categorias={[{ id: 1, nombre: 'Cilindros', cantidad: 120 }]} disponibilidad={[
            { nombre: 'Stock normal', cantidad: 3, color: '#004b87' },
            { nombre: 'Stock crítico', cantidad: 1, color: '#f37021' },
            { nombre: 'Sin stock', cantidad: 0, color: '#dc3545' }
        ]} />)
        const barras = screen.getByRole('group', { name: 'Unidades por categoría' })
        expect(within(barras).getByText('Cilindros')).toBeInTheDocument()
        expect(within(barras).getByText('120', { selector: 'strong' })).toBeInTheDocument()
        expect(screen.getByText('3 (75.0%)')).toBeInTheDocument()
        expect(screen.getByText('1 (25.0%)')).toBeInTheDocument()
        expect(screen.getByText('0 (0.0%)')).toBeInTheDocument()
    })

    // Incorrecta: Un inventario vacío no debe generar porcentajes indefinidos
    // Prueba corregida: Presentar el mensaje de falta de datos sin dibujar sectores ficticios
    it('Incorrecta: Evita dibujar un gráfico circular sin productos', () => {
        render(<AdminGraficos categorias={[]} disponibilidad={[]} />)
        expect(screen.getByText('No hay datos de inventario disponibles.')).toBeInTheDocument()
        expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })
})
