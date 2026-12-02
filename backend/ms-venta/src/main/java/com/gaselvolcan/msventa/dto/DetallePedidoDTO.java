package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Detalle de los productos comprados.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class DetallePedidoDTO {

    private Integer id;

    private String codigo;

    private String nombre;

    private Integer cantidad;

    private Integer precio;
}
