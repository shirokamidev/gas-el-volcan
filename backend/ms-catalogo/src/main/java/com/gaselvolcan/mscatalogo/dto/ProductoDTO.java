package com.gaselvolcan.mscatalogo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

// Datos de producto que se intercambian mediante la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductoDTO {

    private Integer id;

    @NotBlank(message = "Debes ingresar código")
    @Size(max = 40, message = "El campo código no puede superar 40 caracteres")
    private String codigo;

    @NotBlank(message = "Debes ingresar nombre")
    @Size(max = 160, message = "El campo nombre no puede superar 160 caracteres")
    private String nombre;

    @NotBlank(message = "Debes ingresar categoría")
    @Size(max = 70, message = "El campo categoría no puede superar 70 caracteres")
    private String categoria;

    @Size(max = 500, message = "El campo descripción no puede superar 500 caracteres")
    private String descripcion;

    @NotNull(message = "El campo precio residencial es obligatorio")
    @Positive(message = "El campo precio residencial debe ser mayor que cero")
    private Integer precioResidencial;

    @NotNull(message = "El campo precio comercial es obligatorio")
    @Positive(message = "El campo precio comercial debe ser mayor que cero")
    private Integer precioComercial;

    @PositiveOrZero(message = "El campo stock no puede ser negativo")
    private Integer stock = 0;

    @PositiveOrZero(message = "El campo stock crítico no puede ser negativo")
    private Integer stockCritico = 0;

    @Size(max = 255, message = "El campo imagen no puede superar 255 caracteres")
    @Pattern(regexp = "(|/images/[^\\s]+|/api/v1/imagenes/[a-f0-9-]{36}\\.(png|jpg)|https://[^\\s]+)", message = "El formato de imagen no es válido")
    private String imagen;

    private LocalDateTime fechaCreacion;

    private LocalDateTime fechaActualizacion;
}
