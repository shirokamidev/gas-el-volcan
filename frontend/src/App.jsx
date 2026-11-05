import { BrowserRouter } from 'react-router-dom'
import { ProductosProvider } from './context/ProductosContext'
import { CarritoProvider } from './context/CarritoContext'
import AuthProvider from './context/AuthProvider'
import { OrdenesProvider } from './context/OrdenesContext'
import Routes from './Routes'
import useCerrarAvisosFuera from './hooks/useCerrarAvisosFuera'

// Rutas y datos compartidos
function App() {
    useCerrarAvisosFuera()

    return (
        <ProductosProvider>
            <CarritoProvider>
                <AuthProvider>
                    <OrdenesProvider>
                        <BrowserRouter>
                            <Routes />
                        </BrowserRouter>
                    </OrdenesProvider>
                </AuthProvider>
            </CarritoProvider>
        </ProductosProvider>
    )
}

export default App
