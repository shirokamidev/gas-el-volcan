package com.gaselvolcan.mscontenido.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

// Bloque de contenido con su texto y elementos.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BloqueDTO {

    private String tipo;
    private String texto;
    private List<ElementoDTO> items;
}
