package com.gaselvolcan.mscontenido.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Elemento de una lista de contenido.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ElementoDTO {

    private String texto;
}
