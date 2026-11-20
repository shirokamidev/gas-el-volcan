package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos del registro de pago.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PagoRequestDTO {

    private Integer pedidoId;

    private String numero;

    private String medioPago;

    private java.math.BigDecimal monto;
}
