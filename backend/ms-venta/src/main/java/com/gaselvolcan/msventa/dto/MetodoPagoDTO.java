package com.gaselvolcan.msventa.dto;

import lombok.Data;

// Transporta un medio de pago recibido de ms-pago
@Data
public class MetodoPagoDTO {

    private Integer id;

    private String nombre;
}
