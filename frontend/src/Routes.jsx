import useEstadoServicios from './hooks/useEstadoServicios'
import ServicioNoDisponible from './components/molecules/ServicioNoDisponible'
import LayoutAdmin from './components/templates/LayoutAdmin'
import { Navigate, Outlet, Route, Routes as RouterRoutes, useLocation } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import useRestablecerScroll from './hooks/useRestablecerScroll'
import LayoutPublico from './containers/LayoutPublicoContainer'

import Home from './components/pages/publicas/Home'
import Sucursales from './components/pages/publicas/Sucursales'
import Contacto from './components/pages/publicas/Contacto'
import Nosotros from './components/pages/publicas/Nosotros'
import Catalogo from './components/pages/tienda/Catalogo'
import DetalleProducto from './components/pages/tienda/DetalleProducto'
import Carrito from './components/pages/tienda/Carrito'
import Blogs from './components/pages/publicas/Blogs'
import DetalleBlog from './components/pages/publicas/DetalleBlog'
import Legales from './components/pages/publicas/Legales'
import Login from './components/pages/auth/Login'
import Registro from './components/pages/auth/Registro'
import AdminBlogsContainer from './containers/AdminBlogsContainer'
import AdminContactos from './components/pages/admin/AdminContactos'
import AdminDashboard from './components/pages/admin/AdminDashboard'
import AdminProductos from './components/pages/admin/AdminProductos'
import AdminFormularioProductoPage from './components/pages/admin/AdminFormularioProductoPage'
import AdminUsuarios from './components/pages/admin/AdminUsuarios'
import AdminFormularioUsuarioPage from './components/pages/admin/AdminFormularioUsuarioPage'
import AdminOrdenes from './components/pages/admin/AdminOrdenes'
import AdminPerfil from './components/pages/admin/AdminPerfil'
import AdminCategoriasContainer from './containers/AdminCategoriasContainer'
import AdminCriticosContainer from './containers/AdminCriticosContainer'
import AdminReportesContainer from './containers/AdminReportesContainer'
import AdminHistorialUsuarioContainer from './containers/AdminHistorialUsuarioContainer'
import AdminBoletaContainer from './containers/AdminBoletaContainer'
import Checkout from './components/pages/tienda/Checkout'
import PedidoConfirmado from './components/pages/tienda/PedidoConfirmado'
import PagoFallido from './components/pages/tienda/PagoFallido'
import MiCuenta from './components/pages/publicas/MiCuenta'
import Rastreo from './components/pages/publicas/Rastreo'
import Ofertas from './components/pages/publicas/Ofertas'
import NoEncontrada from './components/pages/publicas/NoEncontrada'
import { esAdministradorRegistrado } from './utils/permisosAdministracion'

// Mantiene accesibles las rutas que no dependen del servicio afectado
function SeccionDisponible({ servicios, administrativa = false, children }) {
    const fallos = useEstadoServicios()
    const servicio = servicios.find(nombre => fallos[nombre])
    if (servicio) {
        const aviso = <ServicioNoDisponible mensaje={fallos[servicio]} />
        if (administrativa) {
            return <LayoutAdmin titulo="Servicio no disponible" descripcion="La sección no pudo comunicarse con el servidor.">{aviso}</LayoutAdmin>
        }
        return aviso
    }
    return children
}

// Encabezado y pie de página públicos
function RutasPublicas() {
    return <LayoutPublico><Outlet /></LayoutPublico>
}

// Acceso al panel de administración
function RutaAdministracion() {
    const { usuarioActual } = useAuth()
    if (!usuarioActual) return <Navigate to="/login" replace />
    if (usuarioActual.rol === 'vendedor') return <Navigate to="/admin/productos" replace />
    if (!esAdministradorRegistrado(usuarioActual)) return <Navigate to="/" replace />
    return <Outlet />
}

// Consulta de productos y pedidos por administración o ventas.
function RutaVentas() {
    const { usuarioActual } = useAuth()
    if (!usuarioActual) return <Navigate to="/login" replace />
    if (usuarioActual.rol !== 'administrador' && usuarioActual.rol !== 'vendedor') return <Navigate to="/" replace />
    return <Outlet />
}

// Acceso a compras y perfil
function RutaCliente() {
    const { usuarioActual } = useAuth()
    const location = useLocation()
    if (!usuarioActual) return <Navigate to="/login" replace state={{ destino: location.pathname, mensaje: 'Inicia sesión para continuar.' }} />
    if (usuarioActual.rol === 'administrador') return <Navigate to="/admin" replace />
    if (usuarioActual.rol === 'vendedor') return <Navigate to="/admin/productos" replace />
    return <Outlet />
}

// Rutas de compra y pedidos
function Routes() {
    useRestablecerScroll()
    return (
        <RouterRoutes>
            <Route path="/login" element={<SeccionDisponible servicios={['acceso']}><Login /></SeccionDisponible>} />
            <Route path="/registro" element={<SeccionDisponible servicios={['acceso', 'logistica']}><Registro /></SeccionDisponible>} />
            <Route element={<RutaVentas />}>
                <Route path="/admin/productos" element={<SeccionDisponible servicios={['catalogo']} administrativa><AdminProductos /></SeccionDisponible>} />
                <Route path="/admin/pedidos" element={<SeccionDisponible servicios={['venta', 'logistica', 'pago']} administrativa><AdminOrdenes /></SeccionDisponible>} />
                <Route path="/admin/perfil" element={<SeccionDisponible servicios={['acceso', 'logistica']} administrativa><AdminPerfil /></SeccionDisponible>} />
            </Route>
            <Route element={<RutaAdministracion />}>
                <Route path="/admin" element={<SeccionDisponible servicios={['catalogo', 'venta', 'acceso', 'logistica', 'pago']} administrativa><AdminDashboard /></SeccionDisponible>} />
                <Route path="/admin/contactos" element={<SeccionDisponible servicios={['contacto']} administrativa><AdminContactos /></SeccionDisponible>} />
                <Route path="/admin/blogs" element={<SeccionDisponible servicios={['contenido']} administrativa><AdminBlogsContainer /></SeccionDisponible>} />
                <Route path="/admin/productos/criticos" element={<SeccionDisponible servicios={['catalogo']} administrativa><AdminCriticosContainer /></SeccionDisponible>} />
                <Route path="/admin/categorias" element={<SeccionDisponible servicios={['catalogo']} administrativa><AdminCategoriasContainer /></SeccionDisponible>} />
                <Route path="/admin/reportes" element={<SeccionDisponible servicios={['venta', 'catalogo', 'logistica', 'pago']} administrativa><AdminReportesContainer /></SeccionDisponible>} />
                <Route path="/admin/pedidos/:numero/boleta" element={<SeccionDisponible servicios={['venta', 'pago', 'logistica']} administrativa><AdminBoletaContainer /></SeccionDisponible>} />
                <Route path="/admin/usuarios/historial/:id" element={<SeccionDisponible servicios={['venta', 'acceso', 'usuarios', 'logistica', 'pago']} administrativa><AdminHistorialUsuarioContainer /></SeccionDisponible>} />
                <Route path="/admin/productos/nuevo" element={<SeccionDisponible servicios={['catalogo']} administrativa><AdminFormularioProductoPage edicion={false} /></SeccionDisponible>} />
                <Route path="/admin/productos/editar/:id" element={<SeccionDisponible servicios={['catalogo']} administrativa><AdminFormularioProductoPage edicion /></SeccionDisponible>} />
                <Route path="/admin/usuarios" element={<SeccionDisponible servicios={['acceso', 'usuarios', 'logistica']} administrativa><AdminUsuarios /></SeccionDisponible>} />
                <Route path="/admin/usuarios/nuevo" element={<SeccionDisponible servicios={['acceso', 'usuarios', 'logistica']} administrativa><AdminFormularioUsuarioPage edicion={false} /></SeccionDisponible>} />
                <Route path="/admin/usuarios/editar/:id" element={<SeccionDisponible servicios={['acceso', 'usuarios', 'logistica']} administrativa><AdminFormularioUsuarioPage edicion /></SeccionDisponible>} />
            </Route>
            <Route element={<RutaCliente />}>
                <Route element={<RutasPublicas />}>
                    <Route path="/checkout" element={<SeccionDisponible servicios={['catalogo', 'ofertas', 'carrito', 'venta', 'pago', 'logistica', 'acceso']}><Checkout /></SeccionDisponible>} />
                    <Route path="/pedido-confirmado/:numero" element={<SeccionDisponible servicios={['venta', 'pago', 'logistica']}><PedidoConfirmado /></SeccionDisponible>} />
                    <Route path="/pago-fallido" element={<PagoFallido />} />
                    <Route path="/mi-cuenta" element={<MiCuenta />} />
                    <Route path="/mi-cuenta/:seccion" element={<MiCuenta />} />
                </Route>
            </Route>
            <Route element={<RutasPublicas />}>
                <Route path="/" element={<Home />} />
                <Route path="/sucursales" element={<SeccionDisponible servicios={['logistica']}><Sucursales /></SeccionDisponible>} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/blogs" element={<SeccionDisponible servicios={['contenido']}><Blogs /></SeccionDisponible>} />
                <Route path="/blogs/:id" element={<SeccionDisponible servicios={['contenido']}><DetalleBlog /></SeccionDisponible>} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/legales" element={<Legales />} />
                <Route path="/productos" element={<SeccionDisponible servicios={['catalogo']}><Catalogo /></SeccionDisponible>} />
                <Route path="/producto/:id" element={<SeccionDisponible servicios={['catalogo']}><DetalleProducto /></SeccionDisponible>} />
                <Route path="/carrito" element={<SeccionDisponible servicios={['carrito', 'catalogo', 'ofertas']}><Carrito /></SeccionDisponible>} />
                <Route path="/rastreo" element={<SeccionDisponible servicios={['venta', 'logistica', 'pago']}><Rastreo /></SeccionDisponible>} />
                <Route path="/ofertas" element={<SeccionDisponible servicios={['catalogo', 'ofertas']}><Ofertas /></SeccionDisponible>} />
            </Route>
            <Route path="*" element={<NoEncontrada />} />
        </RouterRoutes>
    )
}

export default Routes
