package com.gaselvolcan.mscatalogo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

// Datos de oferta que se intercambian mediante la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class OfertaDTO {

    private Integer id;

    @NotNull(message = "El campo identificador del producto es obligatorio")
    private Integer productoId;

    @NotNull(message = "El campo porcentaje es obligatorio")
    @Min(value = 1, message = "El campo porcentaje debe ser mayor o igual a 1")
    @Max(value = 100, message = "El campo porcentaje debe ser menor o igual a 100")
    private Integer porcentaje;

    private LocalDateTime fechaCreacion;

    private LocalDateTime fechaActualizacion;
}
