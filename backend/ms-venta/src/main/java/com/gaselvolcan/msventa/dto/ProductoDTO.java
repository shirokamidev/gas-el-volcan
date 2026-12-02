package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos de inventario necesarios para validar el carrito.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductoDTO {

    private Integer id;

    private Integer stock;
}
