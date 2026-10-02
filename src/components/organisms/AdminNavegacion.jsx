import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
    Menu, X, PanelLeftClose, PanelLeftOpen, LayoutDashboard, Package, AlertTriangle, BarChart3, Tags, Receipt,
    PlusCircle, Users, UserPlus, ClipboardList, UserRound, Store, LogOut, Mail
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import logoVolcan from '../../assets/images/logo-volcan.svg'
import faviconVolcan from '../../assets/images/favicon-volcan.svg'

// La elección de expandir se conserva al cambiar de vista, pero no al recargar
let menuAdminExpandido = false

const enlaces = [
    { ruta: '/admin', etiqueta: 'Dashboard', Icono: LayoutDashboard, final: true },
    { ruta: '/admin/productos', etiqueta: 'Lista de productos', Icono: Package, final: true },
    { ruta: '/admin/productos/nuevo', etiqueta: 'Nuevo producto', Icono: PlusCircle },
    { ruta: '/admin/productos/criticos', etiqueta: 'Productos críticos', Icono: AlertTriangle },
    { ruta: '/admin/categorias', etiqueta: 'Categorías', Icono: Tags },
    { ruta: '/admin/usuarios', etiqueta: 'Lista de usuarios', Icono: Users, final: true },
    { ruta: '/admin/usuarios/nuevo', etiqueta: 'Nuevo usuario', Icono: UserPlus },
    { ruta: '/admin/pedidos', etiqueta: 'Pedidos y boletas', Icono: Receipt },
    { ruta: '/admin/blogs', etiqueta: 'Blogs', Icono: ClipboardList },
    { ruta: '/admin/contactos', etiqueta: 'Mensajes de contacto', Icono: Mail },
    { ruta: '/admin/reportes', etiqueta: 'Reportes', Icono: BarChart3 },
    { ruta: '/admin/perfil', etiqueta: 'Mi perfil', Icono: UserRound }
]

// El menú se muestra vertical en móvil y puede plegarse a iconos en escritorio
function AdminNavegacion() {
    const { usuarioActual, cerrarSesion } = useAuth()
    const ubicacion = useLocation()
    const [menuAbierto, setMenuAbierto] = useState(false)
    const [reducido, setReducido] = useState(() => !menuAdminExpandido)

    function alternarMenuEscritorio() {
        const siguiente = !reducido
        setReducido(siguiente)
        menuAdminExpandido = !siguiente
    }

    useEffect(() => {
        setMenuAbierto(false)
    }, [ubicacion.pathname])

    let textoMenuMovil = 'Abrir menú administrativo'
    if (menuAbierto) textoMenuMovil = 'Cerrar menú administrativo'
    let textoBotonEscritorio = 'Contraer menú'
    let tituloBotonEscritorio = 'Contraer menú'
    if (reducido) {
        textoBotonEscritorio = 'Expandir menú'
        tituloBotonEscritorio = 'Expandir menú'
    }

    let clasesLateral = 'admin-lateral'
    if (reducido) clasesLateral += ' admin-lateral-reducido'
    let clasesPanel = 'admin-panel-navegacion'
    if (menuAbierto) clasesPanel += ' abierto'

    if (!usuarioActual || usuarioActual.rol !== 'administrador') {
        return <aside className={clasesLateral}><p>La sesión administrativa no está disponible.</p></aside>
    }

    return (
        <aside className={clasesLateral}>
            <div className="admin-barra-movil">
                <button type="button" className="admin-boton-menu admin-boton-movil"
                    onClick={() => setMenuAbierto(!menuAbierto)}
                    aria-label={textoMenuMovil}
                    aria-expanded={menuAbierto} aria-controls="admin-panel-navegacion">
                    {menuAbierto && <X size={23} aria-hidden="true" />}
                    {!menuAbierto && <Menu size={23} aria-hidden="true" />}
                </button>
                <Link to="/admin" className="admin-marca" onClick={() => setMenuAbierto(false)}>
                    <img className="admin-logo-completo" src={logoVolcan} alt="Gas El Volcán" />
                    <img className="admin-logo-reducido" src={faviconVolcan} alt="" />
                </Link>
                <button type="button" className="admin-boton-menu admin-boton-escritorio"
                    onClick={alternarMenuEscritorio}
                    aria-label={textoBotonEscritorio}
                    title={tituloBotonEscritorio}>
                    {reducido && <PanelLeftOpen size={21} aria-hidden="true" />}
                    {!reducido && <PanelLeftClose size={21} aria-hidden="true" />}
                    <span className="admin-texto-control">{textoBotonEscritorio}</span>
                </button>
            </div>
            <div id="admin-panel-navegacion" className={clasesPanel}>
                <div className="admin-identidad">
                    {usuarioActual.imagenUsuario && <img src={usuarioActual.imagenUsuario} className="admin-foto" alt="Fotografía de perfil" />}
                    {!usuarioActual.imagenUsuario && <div className="admin-avatar"><UserRound size={22} aria-hidden="true" /></div>}
                    <div className="admin-texto-identidad">
                        <strong>{[usuarioActual.nombre, usuarioActual.apellidoPaterno].filter(Boolean).join(' ')}</strong>
                        <small>Administración</small>
                    </div>
                </div>
                <nav className="admin-menu" aria-label="Menú de administración">
                    {enlaces.map(item => (
                        <NavLink key={item.ruta} to={item.ruta} end={item.final}
                            title={item.etiqueta}
                            className={({ isActive }) => {
                                if (isActive) return 'admin-enlace activo'
                                return 'admin-enlace'
                            }}>
                            <item.Icono size={20} aria-hidden="true" />
                            <span className="admin-texto-enlace">{item.etiqueta}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="admin-menu-inferior">
                    <Link to="/" className="admin-enlace" title="Volver a la tienda">
                        <Store size={20} aria-hidden="true" />
                        <span className="admin-texto-enlace">Volver a la tienda</span>
                    </Link>
                    <a href="/login" className="admin-enlace" title="Cerrar sesión" onClick={cerrarSesion}>
                        <LogOut size={20} aria-hidden="true" />
                        <span className="admin-texto-enlace">Cerrar sesión</span>
                    </a>
                </div>
            </div>
        </aside>
    )
}

export default AdminNavegacion
