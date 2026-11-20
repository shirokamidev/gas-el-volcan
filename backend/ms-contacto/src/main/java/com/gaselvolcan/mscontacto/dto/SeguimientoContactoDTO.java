package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.time.LocalDateTime;

// Permite consultar la respuesta sin exponer los datos personales del remitente.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SeguimientoContactoDTO {

    private String asunto;
    private String mensaje;
    private LocalDateTime fecha;
    private String estado;
    private String respuesta;
    private LocalDateTime fechaRespuesta;
}
