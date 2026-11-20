package com.gaselvolcan.mscontenido.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos de presentación de un artículo del blog.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BlogDTO {

    private Integer id;
    private String titulo;
    private String resumen;
    private String categoria;
    private String nombreCategoria;
    private String fecha;
    private String fechaPublicacion;
    private String imagen;
    private String enlace;
}
