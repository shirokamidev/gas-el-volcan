package com.gaselvolcan.mslogistica.dto;

import lombok.Data;

// Región asociada a la comuna consultada.
@Data
public class ComunaRegionDTO {

    private Integer idComuna;

    private String nombreComuna;

    private String region;
}
