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
import AdminDashboard from './components/pages/admin/AdminDashboard'
import AdminProductos from './components/pages/admin/AdminProductos'
import AdminFormularioProductoPage from './components/pages/admin/AdminFormularioProductoPage'
import AdminUsuarios from './components/pages/admin/AdminUsuarios'
import AdminFormularioUsuarioPage from './components/pages/admin/AdminFormularioUsuarioPage'
import AdminOrdenes from './components/pages/admin/AdminOrdenes'
import AdminBlogs from './components/pages/admin/AdminBlogs'
import AdminContactos from './components/pages/admin/AdminContactos'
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

// Encabezado y pie de página públicos
function RutasPublicas() {
    return <LayoutPublico><Outlet /></LayoutPublico>
}

// Acceso al panel de administración
function RutaAdministracion() {
    const { usuarioActual } = useAuth()
    if (!usuarioActual) return <Navigate to="/login" replace />
    if (!esAdministradorRegistrado(usuarioActual)) return <Navigate to="/" replace />
    return <Outlet />
}

// Acceso a compras y perfil
function RutaCliente() {
    const { usuarioActual } = useAuth()
    const location = useLocation()
    if (!usuarioActual) return <Navigate to="/login" replace state={{ destino: location.pathname, mensaje: 'Inicia sesión para continuar.' }} />
    if (usuarioActual.rol === 'administrador') return <Navigate to="/admin" replace />
    return <Outlet />
}

// Rutas de compra y pedidos
function Routes() {
    useRestablecerScroll()
    return (
        <RouterRoutes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route element={<RutaAdministracion />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/productos" element={<AdminProductos />} />
                <Route path="/admin/productos/criticos" element={<AdminCriticosContainer />} />
                <Route path="/admin/categorias" element={<AdminCategoriasContainer />} />
                <Route path="/admin/reportes" element={<AdminReportesContainer />} />
                <Route path="/admin/pedidos/:numero/boleta" element={<AdminBoletaContainer />} />
                <Route path="/admin/usuarios/historial/:id" element={<AdminHistorialUsuarioContainer />} />
                <Route path="/admin/productos/nuevo" element={<AdminFormularioProductoPage edicion={false} />} />
                <Route path="/admin/productos/editar/:id" element={<AdminFormularioProductoPage edicion />} />
                <Route path="/admin/usuarios" element={<AdminUsuarios />} />
                <Route path="/admin/usuarios/nuevo" element={<AdminFormularioUsuarioPage edicion={false} />} />
                <Route path="/admin/usuarios/editar/:id" element={<AdminFormularioUsuarioPage edicion />} />
                <Route path="/admin/pedidos" element={<AdminOrdenes />} />
                <Route path="/admin/blogs" element={<AdminBlogs />} />
                <Route path="/admin/contactos" element={<AdminContactos />} />
                <Route path="/admin/perfil" element={<AdminPerfil />} />
            </Route>
            <Route element={<RutaCliente />}>
                <Route element={<RutasPublicas />}>
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/pedido-confirmado/:numero" element={<PedidoConfirmado />} />
                    <Route path="/pago-fallido" element={<PagoFallido />} />
                    <Route path="/mi-cuenta" element={<MiCuenta />} />
                    <Route path="/mi-cuenta/:seccion" element={<MiCuenta />} />
                </Route>
            </Route>
            <Route element={<RutasPublicas />}>
                <Route path="/" element={<Home />} />
                <Route path="/sucursales" element={<Sucursales />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blogs/:id" element={<DetalleBlog />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/legales" element={<Legales />} />
                <Route path="/productos" element={<Catalogo />} />
                <Route path="/producto/:id" element={<DetalleProducto />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/rastreo" element={<Rastreo />} />
                <Route path="/ofertas" element={<Ofertas />} />
            </Route>
            <Route path="*" element={<NoEncontrada />} />
        </RouterRoutes>
    )
}

export default Routes
