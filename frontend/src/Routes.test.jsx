import { describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RutasApp from './Routes'
import App from './App'

const sesion = vi.hoisted(() => ({ actual: null }))
vi.mock('./hooks/useAuth', () => ({
    useAuth: () => ({
        usuarioActual: sesion.actual
    })
}))
vi.mock('./hooks/useRestablecerScroll', () => ({
    default: () => {}
}))
// Esta prueba verifica el enrutamiento y los permisos. Los contenedores se prueban por separado
vi.mock('./components/pages/publicas/Home', () => ({
    default: () => <p>Portada de la tienda</p>
}))
vi.mock('./containers/LayoutPublicoContainer', () => ({
    default: ({
        children
    }) => <div data-testid="layout-publico">{children}</div>
}))
vi.mock('./containers/LayoutAutenticacionContainer', () => ({
    default: ({
        children
    }) => <div data-testid="layout-autenticacion">{children}</div>
}))
vi.mock('./containers/AdminContactosContainer', () => ({
    default: () => <p>AdminContactosContainer</p>
}))

vi.mock('./containers/AdminDashboardContainer', () => ({
    default: function AdminDashboardContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminDashboardContainer:{props.idProducto}</p>
        }

        return <p>AdminDashboardContainer</p>
    }
}))
vi.mock('./containers/AdminProductosContainer', () => ({
    default: function AdminProductosContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminProductosContainer:{props.idProducto}</p>
        }

        return <p>AdminProductosContainer</p>
    }
}))
vi.mock('./containers/AdminFormularioProductoContainer', () => ({
    default: function AdminFormularioProductoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminFormularioProductoContainer:{props.idProducto}</p>
        }

        return <p>AdminFormularioProductoContainer</p>
    }
}))
vi.mock('./containers/AdminUsuariosContainer', () => ({
    default: function AdminUsuariosContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminUsuariosContainer:{props.idProducto}</p>
        }

        return <p>AdminUsuariosContainer</p>
    }
}))
vi.mock('./containers/AdminFormularioUsuarioContainer', () => ({
    default: function AdminFormularioUsuarioContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminFormularioUsuarioContainer:{props.idProducto}</p>
        }

        return <p>AdminFormularioUsuarioContainer</p>
    }
}))
vi.mock('./containers/AdminOrdenesContainer', () => ({
    default: function AdminOrdenesContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminOrdenesContainer:{props.idProducto}</p>
        }

        return <p>AdminOrdenesContainer</p>
    }
}))
vi.mock('./containers/AdminPerfilContainer', () => ({
    default: function AdminPerfilContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminPerfilContainer:{props.idProducto}</p>
        }

        return <p>AdminPerfilContainer</p>
    }
}))
vi.mock('./containers/AdminCategoriasContainer', () => ({
    default: function AdminCategoriasContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminCategoriasContainer:{props.idProducto}</p>
        }

        return <p>AdminCategoriasContainer</p>
    }
}))
vi.mock('./containers/AdminCriticosContainer', () => ({
    default: function AdminCriticosContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminCriticosContainer:{props.idProducto}</p>
        }

        return <p>AdminCriticosContainer</p>
    }
}))
vi.mock('./containers/AdminReportesContainer', () => ({
    default: function AdminReportesContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminReportesContainer:{props.idProducto}</p>
        }

        return <p>AdminReportesContainer</p>
    }
}))
vi.mock('./containers/AdminHistorialUsuarioContainer', () => ({
    default: function AdminHistorialUsuarioContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminHistorialUsuarioContainer:{props.idProducto}</p>
        }

        return <p>AdminHistorialUsuarioContainer</p>
    }
}))
vi.mock('./containers/AdminBoletaContainer', () => ({
    default: function AdminBoletaContainerSimulado(props) {
        if (props.idProducto) {
            return <p>AdminBoletaContainer:{props.idProducto}</p>
        }

        return <p>AdminBoletaContainer</p>
    }
}))
vi.mock('./containers/LoginContainer', () => ({
    default: function LoginContainerSimulado(props) {
        if (props.idProducto) {
            return <p>LoginContainer:{props.idProducto}</p>
        }

        return <p>LoginContainer</p>
    }
}))
vi.mock('./containers/RegistroContainer', () => ({
    default: function RegistroContainerSimulado(props) {
        if (props.idProducto) {
            return <p>RegistroContainer:{props.idProducto}</p>
        }

        return <p>RegistroContainer</p>
    }
}))
vi.mock('./containers/CheckoutContainer', () => ({
    default: function CheckoutContainerSimulado(props) {
        if (props.idProducto) {
            return <p>CheckoutContainer:{props.idProducto}</p>
        }

        return <p>CheckoutContainer</p>
    }
}))
vi.mock('./containers/PedidoConfirmadoContainer', () => ({
    default: function PedidoConfirmadoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>PedidoConfirmadoContainer:{props.idProducto}</p>
        }

        return <p>PedidoConfirmadoContainer</p>
    }
}))
vi.mock('./containers/CuentaContainer', () => ({
    default: function CuentaContainerSimulado(props) {
        if (props.idProducto) {
            return <p>CuentaContainer:{props.idProducto}</p>
        }

        return <p>CuentaContainer</p>
    }
}))
vi.mock('./containers/RastreoContainer', () => ({
    default: function RastreoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>RastreoContainer:{props.idProducto}</p>
        }

        return <p>RastreoContainer</p>
    }
}))
vi.mock('./containers/OfertasContainer', () => ({
    default: function OfertasContainerSimulado(props) {
        if (props.idProducto) {
            return <p>OfertasContainer:{props.idProducto}</p>
        }

        return <p>OfertasContainer</p>
    }
}))
vi.mock('./containers/SucursalesContainer', () => ({
    default: function SucursalesContainerSimulado(props) {
        if (props.idProducto) {
            return <p>SucursalesContainer:{props.idProducto}</p>
        }

        return <p>SucursalesContainer</p>
    }
}))
vi.mock('./containers/NosotrosContainer', () => ({
    default: function NosotrosContainerSimulado(props) {
        if (props.idProducto) {
            return <p>NosotrosContainer:{props.idProducto}</p>
        }

        return <p>NosotrosContainer</p>
    }
}))
vi.mock('./containers/BlogsContainer', () => ({
    default: function BlogsContainerSimulado(props) {
        if (props.idProducto) {
            return <p>BlogsContainer:{props.idProducto}</p>
        }

        return <p>BlogsContainer</p>
    }
}))
vi.mock('./containers/DetalleBlogContainer', () => ({
    default: function DetalleBlogContainerSimulado(props) {
        if (props.idProducto) {
            return <p>DetalleBlogContainer:{props.idProducto}</p>
        }

        return <p>DetalleBlogContainer</p>
    }
}))
vi.mock('./containers/ContactoContainer', () => ({
    default: function ContactoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>ContactoContainer:{props.idProducto}</p>
        }

        return <p>ContactoContainer</p>
    }
}))
vi.mock('./containers/CatalogoContainer', () => ({
    default: function CatalogoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>CatalogoContainer:{props.idProducto}</p>
        }

        return <p>CatalogoContainer</p>
    }
}))
vi.mock('./containers/DetalleProductoContainer', () => ({
    default: function DetalleProductoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>DetalleProductoContainer:{props.idProducto}</p>
        }

        return <p>DetalleProductoContainer</p>
    }
}))
vi.mock('./containers/CarritoContainer', () => ({
    default: function CarritoContainerSimulado(props) {
        if (props.idProducto) {
            return <p>CarritoContainer:{props.idProducto}</p>
        }

        return <p>CarritoContainer</p>
    }
}))

function comprobar(ruta, esperado, cuenta = null) {
    cleanup()
    sesion.actual = cuenta
    render(<MemoryRouter initialEntries={[ruta]}><RutasApp /></MemoryRouter>)
    expect(screen.getByText(esperado)).toBeInTheDocument()
}

const cliente = { id: 7, nombre: 'Elena', rol: 'cliente' }
const administrador = { id: 1, nombre: 'Encargada', rol: 'administrador' }

describe('Rutas públicas, sesión del cliente y acceso administrativo', () => {
    // Correcta: Cada ruta conserva su vista y las dos zonas privadas redirigen por rol
    it('Correcta: Mantiene las páginas accesibles y protege compras y módulos administrativos', () => {
        const publicas = [
            ['/', 'Portada de la tienda'],
            ['/contacto', 'ContactoContainer'],
            ['/nosotros', 'NosotrosContainer'],
            ['/sucursales', 'SucursalesContainer'],
            ['/blogs', 'BlogsContainer'],
            ['/blogs/1', 'DetalleBlogContainer'],
            ['/productos', 'CatalogoContainer'],
            ['/producto/7', 'DetalleProductoContainer:7'],
            ['/carrito', 'CarritoContainer'],
            ['/rastreo', 'RastreoContainer'],
            ['/ofertas', 'OfertasContainer'],
            ['/legales', 'Términos y Políticas'],
            ['/ruta-que-no-existe', 'Ups, esta página no existe']
        ]
        for (const [ruta, esperado] of publicas) comprobar(ruta, esperado)
        comprobar('/checkout', 'LoginContainer')
        comprobar('/admin', 'LoginContainer')
        comprobar('/checkout', 'CheckoutContainer', cliente)
        comprobar('/mi-cuenta', 'CuentaContainer', cliente)
        comprobar('/admin', 'Portada de la tienda', cliente)
        comprobar('/admin/contactos', 'LoginContainer')
        comprobar('/admin/contactos', 'Portada de la tienda', cliente)
        comprobar('/admin/contactos', 'AdminProductosContainer', { id: 2, rol: 'vendedor', nombre: 'Vendedor' })
        comprobar('/admin/perfil', 'AdminPerfilContainer', { id: 2, rol: 'vendedor', nombre: 'Vendedor' })
        comprobar('/checkout', 'AdminDashboardContainer', administrador)
        const administrativas = [
            ['/admin', 'AdminDashboardContainer'],
            ['/admin/contactos', 'AdminContactosContainer'],
            ['/admin/productos', 'AdminProductosContainer'],
            ['/admin/productos/criticos', 'AdminCriticosContainer'],
            ['/admin/categorias', 'AdminCategoriasContainer'],
            ['/admin/reportes', 'AdminReportesContainer'],
            ['/admin/productos/nuevo', 'AdminFormularioProductoContainer'],
            ['/admin/productos/editar/7', 'AdminFormularioProductoContainer'],
            ['/admin/usuarios', 'AdminUsuariosContainer'],
            ['/admin/usuarios/nuevo', 'AdminFormularioUsuarioContainer'],
            ['/admin/usuarios/editar/7', 'AdminFormularioUsuarioContainer'],
            ['/admin/pedidos', 'AdminOrdenesContainer'],
            ['/admin/perfil', 'AdminPerfilContainer'],
            ['/admin/pedidos/GV-684219-572361/boleta', 'AdminBoletaContainer'],
            ['/admin/usuarios/historial/7', 'AdminHistorialUsuarioContainer']
        ]
        for (const [ruta, esperado] of administrativas) comprobar(ruta, esperado, administrador)
        comprobar('/registro', 'RegistroContainer')
        comprobar('/pedido-confirmado/GV-684219-572361', 'PedidoConfirmadoContainer', cliente)

        // Comprueba el montaje de App con las rutas y los cuatro proveedores reales
        cleanup()
        sesion.actual = null
        window.history.replaceState({}, '', '/')
        render(<App />)
        expect(screen.getByTestId('layout-publico')).toBeInTheDocument()
        expect(screen.getByText('Portada de la tienda')).toBeInTheDocument()
    })

    // Incorrecta: Un rol alterado en la sesión local no equivale a una autorización verificada
    // Prueba corregida: Validar los permisos antes de acceder a funciones administrativas y volver a comprobarlos al cambiar la sesión
    it('Incorrecta: Impide el acceso administrativo de una sesión de cliente', () => {
        sesion.actual = { id: 40, nombre: 'Cliente sin permiso', rol: 'cliente' }
        render(<MemoryRouter initialEntries={['/admin']}><RutasApp /></MemoryRouter>)
        expect(screen.queryByText('AdminDashboardContainer')).not.toBeInTheDocument()
    })
})
