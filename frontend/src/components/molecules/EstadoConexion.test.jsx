import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EstadoConexion from './EstadoConexion'

describe('Estado de conexión', () => {
    // Correcta: Mientras se consulta la API solo se muestra la carga
    it('Correcta: Muestra el estado de carga sin ofrecer reintentar', () => {
        render(<EstadoConexion cargando={true} />)

        expect(screen.getByRole('status')).toBeInTheDocument()
        expect(screen.getByText('Cargando contenido...')).toBeInTheDocument()
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    // Incorrecta: Un error de conexión no debe dejar la pantalla cargando indefinidamente
    // Prueba corregida: Mostrar el error y permitir reintentar la solicitud
    it('Incorrecta: Informa la desconexión y permite volver a cargar', async () => {
        const reintentar = vi.fn()
        render(<EstadoConexion mensaje="Solicitud: /contenidos (HTTP 500)" reintentar={reintentar} />)

        expect(screen.getByRole('alert')).toBeInTheDocument()
        expect(screen.getByText('Solicitud: /contenidos (HTTP 500)')).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))
        expect(reintentar).toHaveBeenCalledTimes(1)
    })
})
