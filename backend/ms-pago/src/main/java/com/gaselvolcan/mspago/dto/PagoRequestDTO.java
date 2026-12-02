package com.gaselvolcan.mspago.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

// Datos del registro de pago.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PagoRequestDTO {

    @NotNull(message = "El pedido es obligatorio")
    @Positive(message = "El identificador del pedido debe ser positivo")
    private Integer pedidoId;

    @NotBlank(message = "El número es obligatorio")
    @Size(max = 40, message = "El número no puede superar 40 caracteres")
    private String numero;

    @NotBlank(message = "El medio de pago es obligatorio")
    @Size(max = 50, message = "El medio de pago no puede superar 50 caracteres")
    private String medioPago;

    @NotNull(message = "El monto es obligatorio")
    @PositiveOrZero(message = "El monto no puede ser negativo")
    @Digits(integer = 12, fraction = 0, message = "El monto debe ser un valor entero en pesos")
    private BigDecimal monto;
}
