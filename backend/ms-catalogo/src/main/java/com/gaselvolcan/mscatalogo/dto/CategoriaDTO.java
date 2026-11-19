package com.gaselvolcan.mscatalogo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

// Datos de categoria que se intercambian mediante la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CategoriaDTO {

    private Integer id;

    private String valor;

    @NotBlank(message = "Debes ingresar nombre de la categoría")
    @Size(max = 70, message = "El campo nombre de la categoría no puede superar 70 caracteres")
    private String label;

    private LocalDateTime fechaCreacion;

    private LocalDateTime fechaActualizacion;
}
