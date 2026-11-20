package com.gaselvolcan.msventa.dto;

import lombok.Data;
import java.util.List;

// Transporta los estados y la duración estimada del recorrido de un pedido
@Data
public class ConfiguracionPedidoDTO {

    private List<String> etapasDespacho;

    private Integer duracionRecorrido;

    private Integer costoDespacho;

    private String codigoCupon;

    private Integer porcentajeCupon;
}
