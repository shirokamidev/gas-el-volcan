import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Navbar, Nav, NavDropdown } from 'react-bootstrap'
import { CircleUserRound, ShoppingCart, Truck, LogOut, Settings, LayoutDashboard, LogIn, UserPlus, UserRound } from 'lucide-react'
import logoVolcan from '../../assets/images/logo-volcan.svg'
import { esAdministradorRegistrado } from '../../utils/permisosAdministracion'

// La navegación pública mantiene visibles los accesos a pedidos y a la cuenta
function NavBar({ totalItems, usuarioActual, cerrarSesion, menuAbierto, setMenuAbierto, cerrarMenu, escritorioAmplio }) {
    const navegar = useNavigate()

    // Cierra la sesión y vuelve al formulario de ingreso
    async function salir(evento) {
        evento.preventDefault()
        if (await cerrarSesion()) {
            cerrarMenu()
            navegar('/login', { replace: true })
        }
    }

    const puedeAdministrar = esAdministradorRegistrado(usuarioActual)
    let rutaCuenta = '/mi-cuenta'
    let etiquetaCuenta = 'MI PERFIL'

    if (puedeAdministrar) {
        rutaCuenta = '/admin/perfil'
        etiquetaCuenta = 'MI PERFIL'
    }

    if (usuarioActual && usuarioActual.rol === 'vendedor') rutaCuenta = '/admin/perfil'

    let tituloCuenta = <span className="boton boton-oscuro barra-cuenta-boton">SUCURSAL VIRTUAL</span>
    if (usuarioActual) {
        tituloCuenta = (
            <span className="boton boton-oscuro barra-cuenta-boton">
                <UserRound size={17} aria-hidden="true" /> {etiquetaCuenta}
            </span>
        )
    }

    let claseNavegacion = 'navegacion-publica py-0'
    let tipoExpansion = false
    if (escritorioAmplio) {
        claseNavegacion += ' escritorio-amplio'
        tipoExpansion = 'lg'
    }

    let claseMenu = 'menu-movil-centrado'
    if (menuAbierto) {
        claseMenu += ' show'
    }

    return (
        <Navbar
            bg="white"
            expand={tipoExpansion}
            className={claseNavegacion}
            expanded={menuAbierto}
            onToggle={setMenuAbierto}
        >
            <div className="contenedor barra-navegacion">
                <Navbar.Toggle aria-controls="menu-navegacion" aria-label="Abrir o cerrar el menú" className="boton-menu-movil" />
                <Navbar.Brand as={Link} to="/" onClick={cerrarMenu} className="enlace-logo m-0">
                    <img src={logoVolcan} alt="Gas El Volcán" className="logo-navegacion" />
                </Navbar.Brand>
                <div id="menu-navegacion" className={claseMenu}>
                    <Nav className="enlaces-navegacion menu-enlaces-principales">
                        <Nav.Link as={NavLink} to="/" end onClick={cerrarMenu}>INICIO</Nav.Link>
                        <Nav.Link as={NavLink} to="/productos" onClick={cerrarMenu}>PRODUCTOS</Nav.Link>
                        <Nav.Link as={NavLink} to="/ofertas" onClick={cerrarMenu}>OFERTAS</Nav.Link>
                        <Nav.Link as={NavLink} to="/sucursales" onClick={cerrarMenu}>SUCURSALES</Nav.Link>
                        <Nav.Link as={NavLink} to="/nosotros" onClick={cerrarMenu}>NOSOTROS</Nav.Link>
                        <Nav.Link as={NavLink} to="/blogs" onClick={cerrarMenu}>BLOGS</Nav.Link>
                        <Nav.Link as={NavLink} to="/contacto" onClick={cerrarMenu}>CONTACTO</Nav.Link>
                    </Nav>
                    <Nav className="enlaces-navegacion menu-enlaces-cuenta">
                        <NavDropdown title={tituloCuenta} id="dropdown-sucursal" className="dropdown-sucursal-custom cuenta-solo-escritorio">
                            {!usuarioActual && (
                                <>
                                    <NavDropdown.Item as={Link} to="/login" onClick={cerrarMenu}>
                                        <LogIn size={17} aria-hidden="true" /> Iniciar sesión
                                    </NavDropdown.Item>
                                    <NavDropdown.Item as={Link} to="/registro" onClick={cerrarMenu}>
                                        <UserPlus size={17} aria-hidden="true" /> Registrarse
                                    </NavDropdown.Item>
                                </>
                            )}
                            {usuarioActual && (
                                <>
                                    {puedeAdministrar && (
                                        <NavDropdown.Item as={Link} to="/admin" onClick={cerrarMenu}>
                                            <LayoutDashboard size={17} aria-hidden="true" /> Dashboard
                                        </NavDropdown.Item>
                                    )}
                                    <NavDropdown.Item as={Link} to={rutaCuenta} onClick={cerrarMenu}>
                                        <Settings size={17} aria-hidden="true" /> Configuración
                                    </NavDropdown.Item>
                                    <NavDropdown.Item as="button" type="button" onClick={salir}>
                                        <LogOut size={17} aria-hidden="true" /> Cerrar sesión
                                    </NavDropdown.Item>
                                </>
                            )}
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/rastreo" onClick={cerrarMenu}>
                                <Truck size={17} aria-hidden="true" /> Rastrear pedido
                            </NavDropdown.Item>
                        </NavDropdown>
                        {!usuarioActual && (
                            <>
                                <Nav.Link as={Link} to="/login" onClick={cerrarMenu} className="cuenta-solo-movil">
                                    <LogIn size={18} aria-hidden="true" /> INICIAR SESIÓN
                                </Nav.Link>
                                <Nav.Link as={Link} to="/registro" onClick={cerrarMenu} className="cuenta-solo-movil">
                                    <UserPlus size={18} aria-hidden="true" /> REGISTRARSE
                                </Nav.Link>
                            </>
                        )}
                        {usuarioActual && (
                            <>
                                <Nav.Link as={Link} to={rutaCuenta} onClick={cerrarMenu} className="cuenta-solo-movil">
                                    <Settings size={18} aria-hidden="true" /> CONFIGURACIÓN
                                </Nav.Link>
                                {puedeAdministrar && (
                                    <Nav.Link as={Link} to="/admin" onClick={cerrarMenu} className="cuenta-solo-movil">
                                        <LayoutDashboard size={18} aria-hidden="true" /> DASHBOARD
                                    </Nav.Link>
                                )}
                            </>
                        )}
                        <Nav.Link as={NavLink} to="/rastreo" onClick={cerrarMenu} className="enlace-rastreo cuenta-solo-movil">
                            <Truck size={18} aria-hidden="true" /> RASTREAR PEDIDO
                        </Nav.Link>
                        <Nav.Link
                            as={NavLink}
                            to="/carrito"
                            onClick={cerrarMenu}
                            className="nav-carrito"
                            aria-label={'Carrito (' + totalItems + ')'}
                        >
                            <ShoppingCart size={18} aria-hidden="true" />
                            <span><span className="cuenta-solo-movil">CARRITO </span>({totalItems})</span>
                        </Nav.Link>
                        {usuarioActual && (
                            <Nav.Link as="button" type="button" onClick={salir} className="cuenta-solo-movil"><LogOut size={18} aria-hidden="true" /> CERRAR SESIÓN</Nav.Link>
                        )}
                    </Nav>
                </div>
            </div>
        </Navbar>
    )
}

export default NavBar
