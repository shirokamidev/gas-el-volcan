package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

// Datos públicos o autorizados del pedido.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PedidoResponseDTO {

    private Integer id;

    private String numero;

    private String fecha;

    private String rut;

    private Integer usuarioId;

    private String cliente;

    private String correo;

    private String telefono;

    private String direccion;

    private String comuna;

    private String referencia;

    private Integer descuento;

    private Integer costoDespacho;

    private String medioPago;

    private String vehiculo;

    private Integer etapa;

    private Long inicioRecorrido;

    private String fechaEntrega;

    private String region;

    private String estado;

    private Long subtotal;

    private Long total;

    private List<DetallePedidoDTO> productos;

    private LocalDateTime fechaCreacion;

    private LocalDateTime fechaActualizacion;
}
