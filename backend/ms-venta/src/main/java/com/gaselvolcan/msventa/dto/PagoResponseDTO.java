package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos del registro de pago.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PagoResponseDTO {

    private Integer pedidoId;

    private String medioPago;

    private String estado;

    private java.math.BigDecimal monto;

    private String numeroComprobante;
}
