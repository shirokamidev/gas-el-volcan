import { describe, it, expect, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AdminTablaUsuarios from './AdminTablaUsuarios'
const usuario = {
    id: 3,
    rut: '22581029K',
    nombre: 'Camila',
    apellidoPaterno: 'Soto',
    correo: 'camila@example.com',
    telefono: '912345678',
    rol: 'cliente'
}
describe('AdminTablaUsuarios', () => {
    // Correcta: Cada cuenta debe tener sus acciones y rol accesibles
    it('Correcta: Muestra el rol legible y tres acciones independientes por usuario', () => {
        render(<MemoryRouter><AdminTablaUsuarios usuarios={[usuario]} buscar="" setBuscar={vi.fn()} eliminar={vi.fn()} /></MemoryRouter>)
        expect(screen.getByText('Cliente')).toBeInTheDocument()
        expect(screen.getByRole('link', {
            name: 'Historial de compras de Camila'
        })).toHaveAttribute('href', '/admin/usuarios/historial/3')
        expect(screen.getByRole('button', {
            name: 'Eliminar Camila'
        })).toBeInTheDocument()

        // Las cuentas heredadas sin rol visible no deben inventar un permiso
        cleanup()
        render(<MemoryRouter><AdminTablaUsuarios usuarios={[{ ...usuario, rol: '' }]} buscar="" setBuscar={vi.fn()} eliminar={vi.fn()} /></MemoryRouter>)
        expect(screen.getByText('Camila Soto')).toBeInTheDocument()
        expect(screen.queryByText('Cliente')).not.toBeInTheDocument()

        // Una búsqueda sin coincidencias conserva la creación de usuarios disponible
        cleanup()
        render(<MemoryRouter><AdminTablaUsuarios usuarios={[]} buscar="No existe" setBuscar={vi.fn()} eliminar={vi.fn()} /></MemoryRouter>)
        expect(screen.getByText('No se encontraron usuarios.')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'NUEVO USUARIO' })).toBeInTheDocument()
    })

    // Incorrecta: Un listado real puede contener personas que comparten el mismo nombre
    // Prueba corregida: Dar a cada acción un nombre accesible inequívoco, sin imponer un formato
    it('Incorrecta: Diferencia acciones de dos cuentas homónimas sin exigir etiquetas literales', async () => {
        const eliminar = vi.fn()
        render(
            <MemoryRouter>
                <AdminTablaUsuarios
                    usuarios={[
                        {
                            id: 1, rut: '111111111', nombre: 'Camila',
                            apellidoPaterno: 'Soto', correo: 'camila.soto@gmail.com',
                            telefono: '912345678', rol: 'cliente'
                        },
                        {
                            id: 2, rut: '222222222', nombre: 'Camila',
                            apellidoPaterno: 'Rojas', correo: 'camila.rojas@gmail.com',
                            telefono: '923456789', rol: 'cliente'
                        }
                    ]}
                    buscar=""
                    setBuscar={vi.fn()}
                    eliminar={eliminar}
                />
            </MemoryRouter>
        )
        const filas = screen.getAllByRole('row').slice(1)
        expect(filas).toHaveLength(2)
        const botones = filas.map(fila => within(fila).getByRole('button', { name: /Eliminar/i }))
        const historiales = filas.map(fila => within(fila).getByRole('link', { name: /Historial/i }))
        // Los destinos conservan la identidad correcta aunque compartan el nombre
        expect(historiales[0]).toHaveAttribute('href', '/admin/usuarios/historial/1')
        expect(historiales[1]).toHaveAttribute('href', '/admin/usuarios/historial/2')
        await userEvent.click(botones[1])
        expect(eliminar).toHaveBeenCalledWith(2, 'Camila')
        const nombresEliminar = botones.map(boton => boton.getAttribute('aria-label'))
        const nombresHistorial = historiales.map(enlace => enlace.getAttribute('aria-label'))
        expect(new Set(nombresEliminar).size).toBe(2)
        expect(new Set(nombresHistorial).size).toBe(2)
    })
})
