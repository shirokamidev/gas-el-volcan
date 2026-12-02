package com.gaselvolcan.mscatalogo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Transporta los datos de sesion.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SesionDTO {

    private Integer id;

    private String rut;

    private String correo;

    private String rol;
}
