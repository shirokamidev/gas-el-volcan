import useEstadoServicios from '../../hooks/useEstadoServicios'
import ServicioNoDisponible from '../molecules/ServicioNoDisponible'
import IconoBasurero from '../atoms/IconoBasurero'
import { Link } from 'react-router-dom'
import { MapPin, Pencil, Eye, ReceiptText } from 'lucide-react'
import MenuCuenta from './MenuCuenta'
import FormularioPerfil from './FormularioPerfil'
import FormularioSeguridad from './FormularioSeguridad'
import DetalleOrden from './DetalleOrden'
import ComprobanteCuenta from './ComprobanteCuenta'
import EtiquetaEstado from '../atoms/EtiquetaEstado'
import { formatearPrecio } from '../../utils/formatearPrecio'
import { mostrarComuna, mostrarRegion } from '../../utils/formatearUbicacion'
import { AVISO_NOVEDADES } from '../../utils/mensajesPreferencias'

// Datos personales y pedidos de la cuenta
function CuentaContenido({
    seccion, primerNombre, usuarioActual, actualizarPerfil, cambiarPassword,
    eliminarCuenta, direcciones, direccion, cambiarDireccion, comunas,
    regionesVolcan, guardarDireccion, quitarDireccion, comenzarEdicionDireccion,
    editandoDireccion, erroresDireccion, mostrarAvisoDireccion = false, preferencia, setPreferencia,
    guardarPreferencias, preferenciaGuardada, mensaje, pedidosCliente, pedidoAbierto,
    alternarPedido, textoPedido, comprobanteAbierto, alternarComprobante
}) {
    const fallos = useEstadoServicios()
    const falloPedidos = fallos.venta || fallos.pago || fallos.logistica
    let estadoPreferencia = 'Desactivada'
    if (usuarioActual.novedades === true) {
        estadoPreferencia = 'Activada'
    }
    const tieneDireccion = direcciones.length > 0
    const mostrarFormularioDireccion = !tieneDireccion || editandoDireccion
    let mensajeDireccion = mensaje
    let claseAvisoDireccion = 'cuenta-mensaje-exito'
    if (mensajeDireccion.startsWith('No se pudo')) claseAvisoDireccion = 'mensaje-error-rectangulo'
    if (Object.keys(erroresDireccion).length) mensajeDireccion = ''
    let tituloFormularioDireccion = 'Registrar dirección'
    if (tieneDireccion) tituloFormularioDireccion = 'Actualizar dirección'
    const esPedido = seccion === 'pedidos'
    let clasesDistribucion = 'cuenta-distribucion'
    if (esPedido) clasesDistribucion += ' cuenta-distribucion-pedidos'

    return (
        <main className="pagina-nueva pagina-cuenta">
            <div className="contenedor">
                <div className="cuenta-bienvenida">
                    <h1>Hola, {primerNombre} {usuarioActual.apellidoPaterno}</h1>
                    <p>Administra tu información y consulta tus pedidos.</p>
                </div>
                <div className={clasesDistribucion}>
                    <MenuCuenta />
                    <div className="cuenta-contenido panel-nuevo">
                        {!seccion && <FormularioPerfil usuario={usuarioActual} alGuardar={actualizarPerfil} />}
                        {seccion === 'seguridad' && (
                            <FormularioSeguridad onCambiar={cambiarPassword} onEliminar={eliminarCuenta} permitirEliminar />
                        )}
                        {seccion === 'direcciones' && fallos.logistica && <ServicioNoDisponible mensaje={fallos.logistica} />}
                        {seccion === 'direcciones' && !fallos.logistica && (
                            <section className="cuenta-seccion">
                                <div className="cuenta-titulo">
                                    <h1>Mi dirección</h1>
                                    <p>Consulta o actualiza tu dirección para las próximas compras.</p>
                                </div>
                                {tieneDireccion && (
                                    <article className="direccion-guardada">
                                        <div className="direccion-guardada-informacion">
                                            <MapPin size={22} aria-hidden="true" />
                                            <div>
                                                <strong>{direcciones[0].calle}</strong>
                                                <p>{mostrarComuna(direcciones[0].region, direcciones[0].comuna)} · {mostrarRegion(direcciones[0].region)}</p>
                                                {direcciones[0].referencia && <p>{direcciones[0].referencia}</p>}
                                            </div>
                                        </div>
                                        <div className="direccion-acciones">
                                            <button type="button" onClick={comenzarEdicionDireccion}>
                                                <Pencil size={16} /> Editar
                                            </button>
                                            <button type="button" onClick={quitarDireccion} className="direccion-eliminar">
                                                <IconoBasurero size={16} /> Eliminar
                                            </button>
                                        </div>
                                    </article>
                                )}
                                {mostrarFormularioDireccion && (
                                    <form className="formulario-nuevo formulario-grilla formulario-direccion" onSubmit={guardarDireccion} noValidate>
                                        <h2 className="campo-ancho">{tituloFormularioDireccion}</h2>
                                        <div>
                                            <label htmlFor="direccion-region">Región <span>*</span></label>
                                            <select id="direccion-region" value={direccion.region} onChange={evento => cambiarDireccion('region', evento.target.value)} aria-invalid={Boolean(erroresDireccion.region)}>
                                                <option value="" disabled>Selecciona una región</option>
                                                {regionesVolcan.map(item => <option key={item.valor} value={item.valor}>{item.texto}</option>)}
                                            </select>
                                            {erroresDireccion.region && <small className="error-nuevo" role="alert">{erroresDireccion.region}</small>}
                                        </div>
                                        <div>
                                            <label htmlFor="direccion-comuna">Comuna <span>*</span></label>
                                            <select id="direccion-comuna" value={direccion.comuna} onChange={evento => cambiarDireccion('comuna', evento.target.value)} aria-invalid={Boolean(erroresDireccion.comuna)}>
                                                <option value="" disabled>Selecciona una comuna</option>
                                                {comunas.map(item => <option key={item.valor} value={item.valor}>{item.texto}</option>)}
                                            </select>
                                            {erroresDireccion.comuna && <small className="error-nuevo" role="alert">{erroresDireccion.comuna}</small>}
                                        </div>
                                        <div className="campo-ancho">
                                            <label htmlFor="direccion-calle">Calle y número <span>*</span></label>
                                            <input id="direccion-calle" value={direccion.calle} onChange={evento => cambiarDireccion('calle', evento.target.value)} placeholder="Calle Volcán 125" aria-invalid={Boolean(erroresDireccion.calle)} />
                                            {erroresDireccion.calle && <small className="error-nuevo" role="alert">{erroresDireccion.calle}</small>}
                                        </div>
                                        <div className="campo-ancho">
                                            <label htmlFor="direccion-referencia">Referencia (opcional)</label>
                                            <input id="direccion-referencia" value={direccion.referencia} onChange={evento => cambiarDireccion('referencia', evento.target.value)} />
                                        </div>
                                        <div className="campo-ancho">
                                            {mostrarAvisoDireccion && Object.keys(erroresDireccion).length > 0 && <p className="mensaje-error-rectangulo" role="alert">Revisa los campos marcados antes de guardar.</p>}
                                            {mensajeDireccion.startsWith('No se pudo') && <p className="mensaje-error-rectangulo" role="alert">{mensajeDireccion}</p>}
                                            <button type="submit" className="boton boton-naranja">GUARDAR DIRECCIÓN</button>
                                        </div>
                                    </form>
                                )}
                                {mensajeDireccion && !mostrarFormularioDireccion && <p className={claseAvisoDireccion} role="status">{mensajeDireccion}</p>}
                            </section>
                        )}
                        {seccion === 'preferencias' && (
                            <section className="cuenta-seccion">
                                <div className="cuenta-titulo">
                                    <h1>Preferencias y novedades</h1>
                                    <p>Guarda tu preferencia para recibir información de ofertas de Gas El Volcán.</p>
                                </div>
                                <form onSubmit={guardarPreferencias}>
                                    <label className="preferencia-correo">
                                        <input type="checkbox" checked={preferencia} onChange={evento => setPreferencia(evento.target.checked)} />
                                        <span>Deseo recibir novedades y promociones en mi correo electrónico.</span>
                                    </label>
                                    <p className="small text-secondary mt-3">Preferencia guardada: <strong>{estadoPreferencia}</strong></p>
                                    <p className="small text-secondary">{AVISO_NOVEDADES}</p>
                                    {mensaje && preferenciaGuardada && <p className="cuenta-mensaje-exito" role="status">{mensaje}</p>}
                                    {mensaje && !preferenciaGuardada && <p className="mensaje-error-rectangulo" role="alert">{mensaje}</p>}
                                    <button type="submit" className="boton boton-azul">GUARDAR PREFERENCIAS</button>
                                </form>
                            </section>
                        )}
                        {seccion === 'pedidos' && falloPedidos && <ServicioNoDisponible mensaje={falloPedidos} />}
                        {seccion === 'pedidos' && !falloPedidos && (
                            <section className="cuenta-seccion cuenta-pedidos">
                                <div className="cuenta-titulo">
                                    <h1>Mis compras</h1>
                                    <p>Revisa tus compras, sus estados y el seguimiento de tus pedidos.</p>
                                </div>
                                {pedidosCliente.length === 0 && (
                                    <div className="cuenta-vacia">
                                        <p>Todavía no tienes pedidos registrados.</p>
                                        <Link className="boton boton-naranja" to="/productos">EXPLORAR PRODUCTOS</Link>
                                    </div>
                                )}
                                {pedidosCliente.map(orden => (
                                    <article key={orden.numero} className="cuenta-pedido">
                                        <div className="cuenta-pedido-resumen">
                                            <strong>{orden.numero}</strong>
                                            <span>{new Date(orden.fecha).toLocaleDateString('es-CL')}</span>
                                            <EtiquetaEstado estado={orden.estado} />
                                            <strong>${formatearPrecio(orden.total)}</strong>
                                            <div className="cuenta-pedido-acciones">
                                                <button type="button" aria-label={textoPedido(orden.numero)} title={textoPedido(orden.numero)} aria-expanded={pedidoAbierto === orden.numero} onClick={() => alternarPedido(orden.numero)}>
                                                    <Eye size={19} aria-hidden="true" />
                                                    <span className="cuenta-accion-texto">Detalle</span>
                                                </button>
                                                <button type="button" aria-label={`Ver boleta de ${orden.numero}`} title="Ver comprobante" aria-expanded={comprobanteAbierto === orden.numero} onClick={() => alternarComprobante(orden.numero)}>
                                                    <ReceiptText size={19} aria-hidden="true" />
                                                    <span className="cuenta-accion-texto">Boleta</span>
                                                </button>
                                            </div>
                                        </div>
                                        {pedidoAbierto === orden.numero && <DetalleOrden key={orden.numero} orden={orden} mostrarEnlace={false} />}
                                        {comprobanteAbierto === orden.numero && <ComprobanteCuenta orden={orden} />}
                                    </article>
                                ))}
                            </section>
                        )}
                        {seccion && !['seguridad', 'direcciones', 'preferencias', 'pedidos'].includes(seccion) && (
                            <div>
                                <h1>Sección no encontrada</h1>
                                <Link to="/mi-cuenta">Volver a mis datos</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default CuentaContenido
