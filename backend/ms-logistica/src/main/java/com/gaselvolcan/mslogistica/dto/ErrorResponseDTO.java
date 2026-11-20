package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Respuesta común para los errores de la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponseDTO {

    private String mensajeRespuesta;
}
