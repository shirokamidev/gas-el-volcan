// Bootstrap y estilos generales de la tienda
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/css/globals.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import EstadoConexion from './components/molecules/EstadoConexion'
import { inicializarApi } from './services/inicializarApi'
import { solicitar } from './services/api'
import { registrarFallo, fallosServicios } from './services/estadoServicios'

const raiz = createRoot(document.getElementById('root'))
let conectado = false
let comprobando = false

// Solicita los datos iniciales sin desmontar las páginas disponibles
async function iniciar() {
    raiz.render(<EstadoConexion cargando={true} />)
    await inicializarApi()
    conectado = true
    raiz.render(<StrictMode><App /></StrictMode>)
}

// Comprueba los servicios disponibles sin interrumpir la navegación
setInterval(async function comprobarConexion() {
    if (!conectado || comprobando) {
        return
    }
    comprobando = true
    const rutas = [
        ['catalogo', '/productos'], ['ofertas', '/ofertas'],
        ['logistica', '/logistica'], ['contenido', '/contenidos'],
        ['venta', '/pedidos/configuracion'], ['pago', '/pagos/metodos']
    ]
    try {
        await Promise.all(rutas.map(async ([servicio, ruta]) => {
            if (!fallosServicios[servicio]) {
                try {
                    await solicitar(ruta)
                } catch (error) {
                    registrarFallo(ruta, error)
                }
            }
        }))
    } finally {
        comprobando = false
    }
}, 30000)

iniciar()
