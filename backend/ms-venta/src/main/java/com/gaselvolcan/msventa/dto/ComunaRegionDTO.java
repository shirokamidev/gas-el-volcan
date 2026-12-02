package com.gaselvolcan.msventa.dto;

import lombok.Data;

// Datos geográficos de la comuna.
@Data
public class ComunaRegionDTO {

    private Integer idComuna;

    private String nombreComuna;

    private String region;
}
