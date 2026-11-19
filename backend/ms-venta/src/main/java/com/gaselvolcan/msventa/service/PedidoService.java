package com.gaselvolcan.msventa.service;

import com.gaselvolcan.msventa.client.*;
import com.gaselvolcan.msventa.dto.*;
import com.gaselvolcan.msventa.model.*;
import com.gaselvolcan.msventa.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.*;

// Servicio para gestionar las operaciones de pedido
@Slf4j
@Service
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    @Autowired
    private AccesoClient accesoClient;

    @Autowired
    private PermisoService permisoService;

    @Autowired
    private CatalogoClient catalogoClient;

    @Autowired
    private LogisticaClient logisticaClient;

    @Autowired
    private PagoClient pagoClient;

    @Autowired
    private TransactionTemplate transaccion;

    private final SecureRandom aleatorio = new SecureRandom();

    @Autowired
    private EstadoPedidoRepository estadoPedidoRepository;

    private static final int PEDIDO_RECIBIDO = 1;
    private static final int EN_CAMINO = 3;
    private static final int ENTREGADO = 4;
    private static final int DURACION_RECORRIDO = 300000;
    private static final int COSTO_DESPACHO = 2500;
    private static final String CODIGO_CUPON = "VOLCAN15";
    private static final int PORCENTAJE_CUPON = 15;

    // Método para obtener la configuración del seguimiento de pedidos
    public ConfiguracionPedidoDTO configuracion() {
        ConfiguracionPedidoDTO respuesta = new ConfiguracionPedidoDTO();
        List<String> estados = new ArrayList<>();
        for (EstadoPedido estado : estadoPedidoRepository.findAllByOrderByIdEstadoPedidoAsc()) {
            estados.add(estado.getNombreEstadoPedido());
        }
        respuesta.setEtapasDespacho(estados);
        respuesta.setDuracionRecorrido(DURACION_RECORRIDO);
        respuesta.setCostoDespacho(COSTO_DESPACHO);
        respuesta.setCodigoCupon(CODIGO_CUPON);
        respuesta.setPorcentajeCupon(PORCENTAJE_CUPON);

        return respuesta;
    }

    // Método para consultar el usuario de la sesión activa
    private SesionDTO usuario(String autorizacion) {
        if (autorizacion == null || autorizacion.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }

        return accesoClient.sesion(autorizacion);
    }

    // Método para validar la longitud y obligatoriedad del dato recibido
    private String texto(String valor, String campo, int longitudMaxima, boolean obligatorio) {
        if (valor == null && !obligatorio) {
            return "";
        }

        if (valor == null) {
            throw invalido();
        }
        String textoValidado = valor.trim();

        if (textoValidado.length() > longitudMaxima
                || (obligatorio
                && textoValidado.isBlank())
                || textoValidado.matches("(?s).*\\p{Cntrl}.*")) {
            throw invalido();
        }

        return textoValidado;
    }

    // Método para construir la respuesta de error para un pedido inválido
    private ResponseStatusException invalido() {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, "Datos del pedido inválidos");
    }

    // Método para construir la respuesta del pedido con sus productos y medio de pago
    public PedidoResponseDTO vista(Pedido pedido) {
        if (pedido.getIdEstadoPedido() == EN_CAMINO
                && pedido.getInicioRecorrido() != null
                && System.currentTimeMillis() - pedido.getInicioRecorrido() >= DURACION_RECORRIDO) {
            pedido.setIdEstadoPedido(ENTREGADO);
            pedido.setFechaEntrega(LocalDateTime.now());
            pedido.setFechaActualizacion(LocalDateTime.now());
            pedidoRepository.save(pedido);
        }
        PedidoResponseDTO respuestaPedido = new PedidoResponseDTO();
        respuestaPedido.setId(pedido.getIdPedido());
        respuestaPedido.setFechaCreacion(pedido.getFechaCreacion());
        respuestaPedido.setFechaActualizacion(pedido.getFechaActualizacion());
        respuestaPedido.setNumero(pedido.getNumeroPedido());
        respuestaPedido.setFecha(pedido.getFechaPedido().toString());
        respuestaPedido.setRut(pedido.getRutCliente());
        respuestaPedido.setUsuarioId(pedido.getIdUsuario());
        respuestaPedido.setCliente(pedido.getNombreCliente());
        respuestaPedido.setCorreo(pedido.getCorreoCliente());
        respuestaPedido.setTelefono(pedido.getTelefonoCliente());
        respuestaPedido.setDireccion(pedido.getDireccionEntrega());
        ComunaRegionDTO comuna = logisticaClient.buscarPorId(pedido.getIdComuna());
        respuestaPedido.setComuna(comuna.getNombreComuna());
        respuestaPedido.setRegion(comuna.getRegion());
        respuestaPedido.setReferencia(pedido.getReferenciaEntrega());
        respuestaPedido.setDescuento(pedido.getPorcentajeDescuento());
        respuestaPedido.setCostoDespacho(pedido.getCostoDespacho());
        respuestaPedido.setMedioPago(pagoClient.buscar(pedido.getIdPedido()).getMedioPago());
        respuestaPedido.setVehiculo(pedido.getPatenteVehiculo());
        respuestaPedido.setEtapa(pedido.getIdEstadoPedido() - 1);
        EstadoPedido estadoPedido = estadoPedidoRepository.findById(pedido.getIdEstadoPedido()).orElseThrow();
        respuestaPedido.setEstado(estadoPedido.getNombreEstadoPedido());
        respuestaPedido.setInicioRecorrido(pedido.getInicioRecorrido());

        if (pedido.getFechaEntrega() != null) {
            respuestaPedido.setFechaEntrega(pedido.getFechaEntrega().toString());
        }
        long subtotal = 0;
        List<DetallePedidoDTO> items = new ArrayList<>();

        for (DetallePedido detallePedido : detallePedidoRepository.findByIdPedido(pedido.getIdPedido())) {
            DetallePedidoDTO detalleRespuesta = new DetallePedidoDTO();
            detalleRespuesta.setId(detallePedido.getIdProducto());
            detalleRespuesta.setCodigo(detallePedido.getCodigoProducto());
            detalleRespuesta.setNombre(detallePedido.getNombreProducto());
            detalleRespuesta.setCantidad(detallePedido.getCantidad());
            detalleRespuesta.setPrecio(detallePedido.getPrecioUnitario());
            items.add(detalleRespuesta);
            subtotal += (long)detallePedido.getCantidad()*detallePedido.getPrecioUnitario();
        }
        respuestaPedido.setProductos(items);
        respuestaPedido.setSubtotal(subtotal);
        respuestaPedido.setTotal(Math.round(subtotal*(100-pedido.getPorcentajeDescuento())/100.0)+pedido.getCostoDespacho());

        return respuestaPedido;
    }

    // Método para obtener todos los registros de pedido de la base de datos
    public List<PedidoResponseDTO> listar(String autorizacion) {
        log.info("Operación listar en Pedido");

        SesionDTO usuarioAutenticado = usuario(autorizacion);
        List<Pedido> registros;

        if (List.of("administrador", "vendedor").contains(usuarioAutenticado.getRol())) {
            registros = pedidoRepository.findAllByOrderByIdPedidoDesc();
        } else {
            registros = pedidoRepository.findByIdUsuarioOrderByIdPedidoDesc(usuarioAutenticado.getId());
        }
        List<PedidoResponseDTO> datos = new ArrayList<>();

        for (Pedido pedido : registros) {
            datos.add(vista(pedido));
        }

        return datos;
    }

    // Método para registrar los datos de la solicitud
    public PedidoResponseDTO crear(String autorizacion, PedidoRequestDTO datos) {
        log.info("Operación crear en Pedido");

        SesionDTO usuarioAutenticado = usuario(autorizacion);

        if (!"cliente".equals(usuarioAutenticado.getRol())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }
        Pedido pedido = new Pedido();
        pedido.setFechaCreacion(LocalDateTime.now());
        pedido.setFechaActualizacion(LocalDateTime.now());
        pedido.setNumeroPedido(String.format("GV-%06d-%06d", 100000+aleatorio.nextInt(900000), 100000+aleatorio.nextInt(900000)));
        pedido.setFechaPedido(LocalDateTime.now());
        pedido.setIdUsuario(usuarioAutenticado.getId());
        pedido.setRutCliente(usuarioAutenticado.getRut());
        pedido.setCorreoCliente(usuarioAutenticado.getCorreo());
        pedido.setNombreCliente(texto(datos.getCliente(), "cliente", 160, true));
        pedido.setTelefonoCliente(texto(datos.getTelefono(), "telefono", 20, true));
        pedido.setDireccionEntrega(texto(datos.getDireccion(), "direccion", 200, true));
        String nombreComuna = texto(datos.getComuna(), "comuna", 70, true);
        ComunaRegionDTO comuna = logisticaClient.buscarPorNombre(nombreComuna);
        pedido.setIdComuna(comuna.getIdComuna());

        if (!comuna.getRegion().equals(texto(datos.getRegion(), "region", 70, true))) {
            throw invalido();
        }
        pedido.setReferenciaEntrega(texto(datos.getReferencia(), "referencia", 100, false));
        String medioPago = texto(datos.getMedioPago(), "medioPago", 50, true);

        // Comprueba que el medio de pago esté registrado en su microservicio
        List<MetodoPagoDTO> metodos = pagoClient.listarMetodos();
        boolean medioValido = false;
        if (metodos != null) {
            for (MetodoPagoDTO metodo : metodos) {
                if (medioPago.equals(metodo.getNombre())) {
                    medioValido = true;
                }
            }
        }

        if (!medioValido) {
            throw invalido();
        }
        pedido.setIdEstadoPedido(PEDIDO_RECIBIDO);
        pedido.setCostoDespacho(COSTO_DESPACHO);
        pedido.setPorcentajeDescuento(0);

        if (CODIGO_CUPON.equals(datos.getCupon())) {
            pedido.setPorcentajeDescuento(PORCENTAJE_CUPON);
        }
        // Se envían únicamente identificadores y cantidades al servicio de catálogo.
        List<ProductoCantidadDTO> items = datos.getProductos();

        if (items == null || items.isEmpty() || items.size() > 100) {
            throw invalido();
        }
        List<ReservaProductoDTO> reserva = catalogoClient.reservar(items);
        try {
            return transaccion.execute(estado -> {
                Pedido guardado = pedidoRepository.saveAndFlush(pedido);
                long subtotal = 0;
                for (ReservaProductoDTO producto : reserva) {
                    DetallePedido detallePedido = new DetallePedido();
                    detallePedido.setIdPedido(guardado.getIdPedido());
                    detallePedido.setIdProducto(producto.getId());
                    detallePedido.setCodigoProducto(producto.getCodigo());
                    detallePedido.setNombreProducto(producto.getNombre());
                    detallePedido.setCantidad(producto.getCantidad());
                    detallePedido.setPrecioUnitario(producto.getPrecio());
                    detallePedidoRepository.save(detallePedido);
                    subtotal += (long) producto.getCantidad() * producto.getPrecio();
                }
                PagoRequestDTO pago = new PagoRequestDTO();
                pago.setPedidoId(guardado.getIdPedido());
                pago.setNumero(guardado.getNumeroPedido());
                pago.setMedioPago(medioPago);
                pago.setMonto(BigDecimal.valueOf(Math.round(subtotal * (100 - guardado.getPorcentajeDescuento()) / 100.0) + guardado.getCostoDespacho()));
                pagoClient.registrar(pago);
                return vista(guardado);
            });
        } catch (RuntimeException error) {
            try {
                if (pedido.getIdPedido() != null) {
                    pagoClient.eliminar(pedido.getIdPedido(), pedido.getNumeroPedido());
                }
            } finally {
                catalogoClient.devolver(items);
            }
            throw error;
        }
    }

    // Método para actualizar los datos del registro
    public PedidoResponseDTO actualizar(String autorizacion, Integer idPedido, int etapa) {
        log.info("Operación actualizar en Pedido");

        permisoService.administrador(autorizacion);
        Pedido pedido = pedidoRepository.findById(idPedido).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        int idEstadoPedido = etapa + 1;
        if (!estadoPedidoRepository.existsById(idEstadoPedido)) {
            throw invalido();
        }
        pedido.setIdEstadoPedido(idEstadoPedido);

        if (etapa == 2 && pedido.getInicioRecorrido() == null) {
            pedido.setInicioRecorrido(System.currentTimeMillis());
            if (pedido.getPatenteVehiculo() == null) {
                pedido.setPatenteVehiculo("LKTR-42");
            }
        }

        if (etapa != 2) {
            pedido.setInicioRecorrido(null);
        }

        if (etapa == 3) {
            pedido.setFechaEntrega(LocalDateTime.now());
        } else {
            pedido.setFechaEntrega(null);
        }
        pedido.setFechaActualizacion(LocalDateTime.now());

        return vista(pedidoRepository.save(pedido));
    }

    // Método para consultar el estado del pedido sin exponer los datos privados del cliente
    public PedidoResponseDTO rastrear(String numero, String rut) {
        log.info("Operación rastrear en Pedido");

        Pedido pedido = pedidoRepository.findByNumeroPedido(numero.toUpperCase(Locale.ROOT)).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (!pedido.getRutCliente().equals(rut.replaceAll("[^0-9kK]", "").toUpperCase(Locale.ROOT))) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        PedidoResponseDTO datos = vista(pedido);
        // El seguimiento público no devuelve el correo ni la dirección particular.
        datos.setCorreo(null);
        datos.setDireccion(null);
        datos.setTelefono(null);
        datos.setCliente(null);
        datos.setUsuarioId(null);
        datos.setReferencia(null);

        return datos;
    }
}
