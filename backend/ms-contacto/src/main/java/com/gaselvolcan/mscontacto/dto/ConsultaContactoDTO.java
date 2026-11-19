package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

// Recibe el código privado de la consulta.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ConsultaContactoDTO {

    @NotBlank(message = "El código privado es obligatorio.")
    @Pattern(regexp = "(?i)[A-HJ-NP-Z2-9]{20}", message = "El formato del código privado no es válido.")
    private String codigo;
}
