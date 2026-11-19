package com.gaselvolcan.mspago.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos públicos de los medios de pago.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class MetodoPagoDTO {

    private Integer id;

    private String nombre;
}
