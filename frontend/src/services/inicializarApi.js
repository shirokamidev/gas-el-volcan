import { limpiarFallos, registrarFallo } from './estadoServicios'
import { iniciarCarrito, limpiarCarritoServidor } from './almacenamientoCarrito'
import { solicitar } from './api'
import { establecerDatos as establecerProductos } from './productosApi'
import { establecerDatos as establecerCategorias } from './categoriasApi'
import { establecerDatos as establecerOfertas } from './ofertasApi'
import { establecerDatos as establecerBlogs } from './blogsApi'
import { establecerDatos as establecerDetalles } from './detallesBlogsApi'
import { establecerSucursales } from './sucursalesApi'
import { establecerVenta, establecerMetodosPago } from './ventaApi'
import { establecerDatos as establecerUsuarios } from './usuariosApi'
import { establecerDatos as establecerOrdenes } from './ordenesApi'

// Guarda los datos de la sesión actual en memoria
export let sesionInicial = null

// Limpia los datos de la sesión cuando el usuario cierra sesión
export function limpiarSesionServidor() {
    sesionInicial = null
    establecerUsuarios([])
    establecerOrdenes([])
}

// Consulta la sesión y los datos que corresponden al rol del usuario
export async function cargarSesionServidor() {
    try {
        const usuario = await solicitar('/accesos/sesion')
        if (usuario.rol === 'administrador') {
            await cargarConsulta('/accesos/usuarios', establecerUsuarios)
        } else {
            establecerUsuarios([])
        }

        await cargarConsulta('/pedidos', establecerOrdenes)

        sesionInicial = usuario
        return usuario
    } catch (error) {
        if (error.estado !== 401) {
            throw error
        }

        limpiarSesionServidor()
        return null
    }
}

// Consulta una ruta sin interrumpir las demás solicitudes
async function cargarConsulta(ruta, establecer) {
    try {
        const datos = await solicitar(ruta)
        establecer(datos)
    } catch (error) {
        registrarFallo(ruta, error)
    }
}

// Consulta los datos iniciales de cada servicio de manera independiente
export async function inicializarApi() {
    limpiarFallos()
    limpiarDatosServidor()

    await Promise.all([
        cargarConsulta('/productos', establecerProductos),
        cargarConsulta('/categorias', establecerCategorias),
        cargarConsulta('/ofertas', establecerOfertas),
        cargarConsulta('/logistica', establecerSucursales),
        cargarConsulta('/contenidos', contenido => {
            establecerBlogs(contenido.blogs)
            establecerDetalles(contenido.detalles)
        }),
        cargarConsulta('/pedidos/configuracion', establecerVenta),
        cargarConsulta('/pagos/metodos', establecerMetodosPago)
    ])

    // Recupera el carrito y la sesión sin bloquear las páginas públicas
    await Promise.all([
        iniciarCarrito().catch(error => registrarFallo('/carritos', error)),
        cargarSesionServidor().catch(error => registrarFallo('/accesos/sesion', error))
    ])
}

// Descarta los datos de memoria cuando el servidor deja de responder
export function limpiarDatosServidor() {
    establecerProductos([])
    establecerCategorias([])
    establecerOfertas([])
    establecerBlogs([])
    establecerDetalles({})
    establecerSucursales({
        regionesVolcan: [], diccionarioComunas: {}, zonasVolcan: [],
        zonaPorComuna: {}, puntosVolcan: [], centroMapaVolcan: []
    })
    establecerVenta({ etapasDespacho: [], duracionRecorrido: 0, costoDespacho: 0, codigoCupon: '', porcentajeCupon: 0 })
    establecerMetodosPago([])
    limpiarCarritoServidor()
    limpiarSesionServidor()
}
