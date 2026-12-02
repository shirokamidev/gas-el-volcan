package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Datos de region que se intercambian mediante la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class RegionDTO {

    private String valor;

    private String texto;
}
