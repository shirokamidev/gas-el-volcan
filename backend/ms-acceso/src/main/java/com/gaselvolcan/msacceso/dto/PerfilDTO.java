package com.gaselvolcan.msacceso.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos intercambiados por la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PerfilDTO {

    private Integer id;

    private String rut;

    private String nombre;

    private String apellidoPaterno;

    private String apellidoMaterno;

    private String telefono;

    private String imagenUsuario;

    private Integer idComuna;

    private String direccion;

    private String referencia;

    private Boolean novedades;
}
