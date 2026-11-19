package com.gaselvolcan.msacceso.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// Datos de entrada para la operación de acceso.
@Data
public class ClaveRequestDTO {

    @NotBlank(message = "Debes ingresar contraseña actual")
    @Size(max = 128, message = "El campo contraseña actual no puede superar 128 caracteres")
    private String actual;

    @NotBlank(message = "Debes ingresar contraseña nueva")
    @Size(min = 4, max = 10, message = "La nueva contraseña debe tener entre 4 y 10 caracteres")
    private String nueva;
}
