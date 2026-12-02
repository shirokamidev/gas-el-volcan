package com.gaselvolcan.mscontenido.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;
import java.util.Map;

// Agrupa las publicaciones de la tienda.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContenidoDTO {

    private List<com.gaselvolcan.mscontenido.model.CategoriaBlog> categoriasBlog;
    private List<BlogDTO> blogs;
    private Map<String, List<BloqueDTO>> detalles;
}
