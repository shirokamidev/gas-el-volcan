package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

// Recibe la respuesta del administrador.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class RespuestaRequestDTO {

    @NotBlank(message = "Debes ingresar mensaje")
    @Size(max = 2000, message = "El campo mensaje no puede superar 2000 caracteres")
    private String mensaje;
}
