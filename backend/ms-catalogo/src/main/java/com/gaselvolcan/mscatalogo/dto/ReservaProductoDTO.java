package com.gaselvolcan.mscatalogo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Producto reservado con el precio calculado en catálogo.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ReservaProductoDTO {

    private Integer id;
    private String codigo;
    private String nombre;
    private Integer cantidad;
    private Integer precio;
}
