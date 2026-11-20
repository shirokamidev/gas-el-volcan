package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.*;
import lombok.Data;

// Identificador y cantidad del producto solicitado.
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ProductoCantidadDTO {

    @NotNull(message = "El campo identificador es obligatorio")
    @Positive(message = "El campo identificador debe ser mayor que cero")
    private Integer id;

    @NotNull(message = "El campo cantidad es obligatorio")
    @Min(value = 1, message = "El campo cantidad debe ser mayor o igual a 1")
    @Max(value = 1000, message = "El campo cantidad debe ser menor o igual a 1000")
    private Integer cantidad;
}
