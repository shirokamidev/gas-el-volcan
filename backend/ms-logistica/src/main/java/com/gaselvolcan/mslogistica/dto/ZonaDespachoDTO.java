package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

// Transporta los datos de zona.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ZonaDespachoDTO {

    private Integer id;

    private String nombre;

    private String descripcion;

    private String horario;

    private String tiempoEstimado;

    private List<Double> posicionReferencia;

    private Integer zoom;

    private String region;
}
