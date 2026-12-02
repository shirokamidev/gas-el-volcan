package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.time.LocalDateTime;

// Transporta el detalle de la consulta al administrador.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContactoResponseDTO {

    private Integer id;
    private String nombre;
    private String correo;
    private String telefono;
    private String asunto;
    private String mensaje;
    private LocalDateTime fecha;
    private String estado;
    private String respuesta;
    private LocalDateTime fechaRespuesta;
}
