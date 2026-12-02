package com.gaselvolcan.msacceso.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// Datos de entrada para la operación de acceso.
@Data
public class EliminarCuentaRequestDTO {

    @NotBlank(message = "Debes ingresar contraseña")
    @Size(max = 128, message = "El campo contraseña no puede superar 128 caracteres")
    private String password;
}
