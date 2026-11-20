package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

// Transporta los datos de comuna.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ComunaDTO {

    private String valor;

    private String texto;

    private List<Double> posicion;
}
