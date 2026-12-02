package com.gaselvolcan.mslogistica.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;
import java.util.Map;

// Transporta los datos de logistica.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class LogisticaDTO {

    private List<RegionDTO> regionesVolcan;

    private Map<String, List<ComunaDTO>> diccionarioComunas;

    private List<ZonaDespachoDTO> zonasVolcan;

    private Map<String, Integer> zonaPorComuna;

    private List<SucursalDTO> puntosVolcan;

    private List<Double> centroMapaVolcan;

}
