import LayoutPublico from '../components/templates/LayoutPublico'
import Header from '../components/organisms/Header'
import NavBarContainer from './NavBarContainer'
import Footer from '../components/organisms/Footer'

// Contenido de las páginas públicas
function LayoutPublicoContainer({ children }) {
    return (
        <LayoutPublico
            header={<Header><NavBarContainer /></Header>}
            footer={<Footer />}
        >
            {children}
        </LayoutPublico>
    )
}

export default LayoutPublicoContainer
