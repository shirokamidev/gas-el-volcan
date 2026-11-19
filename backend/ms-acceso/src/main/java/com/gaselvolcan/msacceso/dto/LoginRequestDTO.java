package com.gaselvolcan.msacceso.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// Datos de entrada para la operación de acceso.
@Data
public class LoginRequestDTO {

    @NotBlank(message = "Debes ingresar correo electrónico")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    @Email(message = "Debes ingresar un correo electrónico válido")
    private String correo;

    @NotBlank(message = "Debes ingresar contraseña")
    @Size(max = 128, message = "El campo contraseña no puede superar 128 caracteres")
    private String password;
}
