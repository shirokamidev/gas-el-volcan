import { NavLink } from 'react-router-dom'
import { CircleUserRound, MapPin, ShieldCheck, Mail, Package } from 'lucide-react'

// Secciones de la cuenta personal
const entradasCuenta = [
    { ruta: '/mi-cuenta', titulo: 'Mis datos personales', Icono: CircleUserRound, final: true },
    { ruta: '/mi-cuenta/direcciones', titulo: 'Mi dirección', Icono: MapPin },
    { ruta: '/mi-cuenta/seguridad', titulo: 'Contraseña y seguridad', Icono: ShieldCheck },
    { ruta: '/mi-cuenta/preferencias', titulo: 'Preferencias y novedades', Icono: Mail },
    { ruta: '/mi-cuenta/pedidos', titulo: 'Mis compras', Icono: Package }
]

function claseEnlace(activo) {
    if (activo) return 'cuenta-menu-enlace activo'
    return 'cuenta-menu-enlace'
}

function MenuCuenta() {
    return (
        <aside className="cuenta-menu">
            <h2>Mi cuenta</h2>
            <nav aria-label="Navegación de mi cuenta">
                {entradasCuenta.map((entrada, indice) => (
                    <div key={entrada.ruta}>
                        {indice === 4 && (
                            <h2 className="cuenta-menu-separador">Mis compras</h2>
                        )}
                        <NavLink
                            to={entrada.ruta}
                            end={entrada.final}
                            className={({ isActive }) => claseEnlace(isActive)}
                        >
                            <entrada.Icono size={18} />
                            <span>{entrada.titulo}</span>
                        </NavLink>
                    </div>
                ))}
            </nav>
        </aside>
    )
}

export default MenuCuenta
