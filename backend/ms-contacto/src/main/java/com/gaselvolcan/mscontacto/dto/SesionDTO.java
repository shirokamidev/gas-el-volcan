package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Transporta la identidad y el rol de la sesión activa.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SesionDTO {

    private Integer id;
    private String rol;
}
