package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

// Transporta los datos de sucursal.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SucursalDTO {

    private Integer id;

    private String nombre;

    private String comuna;

    private String region;

    private Integer zonaId;

    private String referencia;

    private List<Double> posicion;
}
