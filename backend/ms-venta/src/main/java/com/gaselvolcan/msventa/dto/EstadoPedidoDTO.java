package com.gaselvolcan.msventa.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// Etapa solicitada para el pedido.
@Data
public class EstadoPedidoDTO {

    @NotNull(message = "El campo etapa es obligatorio")
    @Min(value = 0, message = "El campo etapa debe ser mayor o igual a 0")
    @Max(value = 3, message = "El campo etapa debe ser menor o igual a 3")
    private Integer etapa;
}
