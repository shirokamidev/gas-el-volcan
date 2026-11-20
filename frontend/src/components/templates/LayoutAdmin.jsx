import AdminNavegacion from '../organisms/AdminNavegacion'
import '../../assets/css/pages/admin-layout.css'

// Distribución estable del panel en móvil, tablet y escritorio
function LayoutAdmin({ titulo, descripcion, children }) {
    return (
        <div className="admin-distribucion">
            <AdminNavegacion />
            <main className="admin-cuerpo">
                <header className="admin-cabecera" aria-live="polite"><h1>{titulo}</h1><p>{descripcion}</p></header>
                {children}
            </main>
        </div>
    )
}
export default LayoutAdmin
