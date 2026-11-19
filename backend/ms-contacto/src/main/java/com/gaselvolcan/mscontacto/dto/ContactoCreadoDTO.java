package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

// Entrega el código privado al registrar una consulta.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContactoCreadoDTO {

    private Integer id;

    private String codigo;
}
