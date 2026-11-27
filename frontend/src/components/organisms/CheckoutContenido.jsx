import { Link } from 'react-router-dom'
import { Banknote, CheckCircle2, CreditCard, Landmark, Package } from 'lucide-react'
import ResumenPedido from '../molecules/ResumenPedido'
import { formatearPrecio } from '../../utils/formatearPrecio'
import { diccionarioComunas } from '../../services/sucursalesApi'
import { metodosPago } from '../../services/ventaApi'

// Presenta el domicilio guardado, los medios de pago y el resumen de compra
function CheckoutContenido({ datos, direccionGuardada = datos, usarOtraDireccion = false, cambiarDireccion = () => {}, comunas, regionesVolcan, confirmar, cambiarCampo, aceptado, setAceptado, errores, carrito, subtotal, descuento, despacho, total, mensaje }) {
    const regionRegistrada = regionesVolcan.find(region => region.valor === direccionGuardada.region)
    const comunasRegistradas = diccionarioComunas[direccionGuardada.region] || []
    const comunaRegistrada = comunasRegistradas.find(comuna => comuna.valor === direccionGuardada.comuna)
    const domicilioCompleto = Boolean(regionRegistrada && comunaRegistrada && direccionGuardada.direccion)
    let nombreComunaRegistrada = direccionGuardada.comuna
    if (comunaRegistrada) nombreComunaRegistrada = comunaRegistrada.texto

    return (
        <main className="pagina-nueva pagina-checkout">
            <div className="contenedor">
                <nav className="ruta-navegacion" aria-label="Ruta de navegación">
                    <span className="ruta-segmento"><Link to="/">Inicio</Link></span>
                    <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to="/carrito">Carrito</Link></span>
                    <span className="ruta-separador" aria-hidden="true">›</span><span aria-current="page">Finalizar compra</span>
                </nav>
                <div className="encabezado-nuevo">
                    <span className="etiqueta-capsula"><CreditCard size={16} aria-hidden="true" /> CONFIRMACIÓN DE PEDIDO</span>
                    <h1>Finaliza tu pedido</h1>
                    <p>Revisa tus datos y confirma tu compra para generar el número de seguimiento.</p>
                </div>
                <div className="checkout-grilla">
                    <form className="panel-nuevo formulario-nuevo checkout-formulario" onSubmit={confirmar} noValidate>
                        <h2><Package size={23} aria-hidden="true" /> Datos de entrega</h2>
                        <div className="formulario-grilla checkout-campos">
                            <div>
                                <label htmlFor="checkout-nombre">Nombre del destinatario <span className="checkout-obligatorio">*</span></label>
                                <input id="checkout-nombre" value={datos.nombre} onChange={evento => cambiarCampo('nombre', evento.target.value)} className={errores.nombre && 'campo-invalido' || ''} aria-invalid={Boolean(errores.nombre)} required />
                                {errores.nombre && <p className="error-campo-nuevo" role="alert">{errores.nombre}</p>}
                            </div>
                            <div>
                                <label htmlFor="checkout-telefono">Celular de contacto <span className="checkout-obligatorio">*</span></label>
                                <input id="checkout-telefono" inputMode="numeric" placeholder="912345678" value={datos.telefono} onChange={evento => cambiarCampo('telefono', evento.target.value)} className={errores.telefono && 'campo-invalido' || ''} aria-invalid={Boolean(errores.telefono)} required />
                                {errores.telefono && <p className="error-campo-nuevo" role="alert">{errores.telefono}</p>}
                            </div>
                            {domicilioCompleto && <fieldset className="campo-ancho checkout-seleccion-direccion">
                                <legend>Dirección de entrega <span className="checkout-obligatorio">*</span></legend>
                                <label className="checkout-direccion-opcion">
                                    <input type="radio" name="direccionEntrega" checked={!usarOtraDireccion} onChange={() => cambiarDireccion(false)} />
                                    <span>Usar mi dirección registrada</span>
                                </label>
                                <label className="checkout-direccion-opcion">
                                    <input type="radio" name="direccionEntrega" checked={usarOtraDireccion} onChange={() => cambiarDireccion(true)} />
                                    <span>Enviar a otra dirección</span>
                                </label>
                            </fieldset>}
                            {domicilioCompleto && !usarOtraDireccion && <div className="campo-ancho checkout-ubicacion-guardada">
                                <p className="checkout-etiqueta-ubicacion">Dirección registrada</p>
                                <p><strong>{nombreComunaRegistrada}</strong>, {regionRegistrada.texto}</p>
                                <p>{direccionGuardada.direccion}</p>
                            </div>}
                            {(!domicilioCompleto || usarOtraDireccion) && <>
                                <div>
                                    <label htmlFor="checkout-region">Región <span className="checkout-obligatorio">*</span></label>
                                    <select id="checkout-region" value={datos.region} onChange={evento => cambiarCampo('region', evento.target.value)} className={errores.region && 'campo-invalido' || ''} aria-invalid={Boolean(errores.region)} required>
                                        <option value="" disabled>Selecciona una región</option>
                                        {regionesVolcan.map(region => <option key={region.valor} value={region.valor}>{region.texto}</option>)}
                                    </select>
                                    {errores.region && <p className="error-campo-nuevo" role="alert">{errores.region}</p>}
                                </div>
                                <div>
                                    <label htmlFor="checkout-comuna">Comuna <span className="checkout-obligatorio">*</span></label>
                                    <select id="checkout-comuna" value={datos.comuna} onChange={evento => cambiarCampo('comuna', evento.target.value)} className={errores.comuna && 'campo-invalido' || ''} aria-invalid={Boolean(errores.comuna)} disabled={!datos.region} required>
                                        <option value="" disabled>Selecciona una comuna</option>
                                        {comunas.map(comuna => <option key={comuna.valor} value={comuna.valor}>{comuna.texto}</option>)}
                                    </select>
                                    {errores.comuna && <p className="error-campo-nuevo" role="alert">{errores.comuna}</p>}
                                </div>
                                <div className="campo-ancho">
                                    <label htmlFor="checkout-direccion">Calle y número <span className="checkout-obligatorio">*</span></label>
                                    <input id="checkout-direccion" value={datos.direccion} placeholder="Calle Volcán 125" onChange={evento => cambiarCampo('direccion', evento.target.value)} className={errores.direccion && 'campo-invalido' || ''} aria-invalid={Boolean(errores.direccion)} required />
                                    {errores.direccion && <p className="error-campo-nuevo" role="alert">{errores.direccion}</p>}
                                </div>
                            </>}
                            <div className="campo-ancho">
                                <label htmlFor="checkout-referencia">Indicaciones para encontrar tu domicilio (opcional)</label>
                                <textarea id="checkout-referencia" rows={4} value={datos.referencia} placeholder="Ej.: casa de reja azul o timbre junto al portón" onChange={evento => cambiarCampo('referencia', evento.target.value)} className={errores.referencia && 'campo-invalido' || ''} aria-invalid={Boolean(errores.referencia)} aria-describedby="checkout-referencia-ayuda" />
                                <p className="checkout-ayuda" id="checkout-referencia-ayuda">Máximo 100 caracteres.</p>
                                {errores.referencia && <p className="error-campo-nuevo" role="alert">{errores.referencia}</p>}
                            </div>
                        </div>
                        <h2 className="checkout-titulo-pago"><CreditCard size={23} aria-hidden="true" /> Medio de pago <span className="checkout-obligatorio">*</span></h2>
                        <div className="eleccion-pago">
                            {metodosPago.map(metodo => (
                                <label className="checkout-opcion-pago" key={metodo.id}>
                                    <input type="radio" name="pago" checked={datos.medioPago === metodo.nombre} onChange={() => cambiarCampo('medioPago', metodo.nombre)} />
                                    {metodo.nombre === 'Pago al recibir' && <Banknote size={19} aria-hidden="true" />}
                                    {metodo.nombre !== 'Pago al recibir' && <Landmark size={19} aria-hidden="true" />}
                                    <span>{metodo.nombre}</span>
                                </label>
                            ))}
                        </div>
                        <div className="checkout-condiciones">
                            <div className="aceptar-checkout">
                                <input id="checkout-aceptacion" type="checkbox" checked={aceptado} onChange={evento => setAceptado(evento.target.checked)} />
                                <label htmlFor="checkout-aceptacion">Confirmo los datos y acepto los <Link to="/legales#terminos">términos del servicio</Link>. <span className="checkout-obligatorio">*</span></label>
                            </div>
                            {errores.aceptado && <p className="error-campo-nuevo" role="alert">{errores.aceptado}</p>}
                        </div>
                        {mensaje && <p className="mensaje-estado-formulario error activo checkout-aviso-general" role="alert">{mensaje}</p>}
                        <button type="submit" className="boton boton-naranja boton-bloque">CONFIRMAR PEDIDO</button>
                    </form>
                    <aside className="panel-nuevo checkout-resumen" aria-label="Resumen de compra">
                        <h2>Resumen de compra</h2>
                        {carrito.map(item => (
                            <div className="checkout-item" key={item.id}>
                                <Link className="checkout-item-imagen" to={`/producto/${item.id}`} aria-label={`Ver detalle de ${item.nombre}`}><img src={item.imagen} alt={item.nombre} /></Link>
                                <div>
                                    <Link className="checkout-item-nombre" to={`/producto/${item.id}`}>{item.nombre}</Link>
                                    <small>{item.cantidad} unidad(es)</small>
                                </div>
                                <strong>${formatearPrecio(item.precioUnitarioVenta * item.cantidad)}</strong>
                            </div>
                        ))}
                        <ResumenPedido subtotal={subtotal} descuento={descuento} costoDespacho={despacho} total={total} />
                        <p className="checkout-nota-privacidad"><CheckCircle2 size={17} aria-hidden="true" /><span>Los datos se guardan únicamente en este navegador.</span></p>
                    </aside>
                </div>
            </div>
        </main>
    )
}

export default CheckoutContenido
