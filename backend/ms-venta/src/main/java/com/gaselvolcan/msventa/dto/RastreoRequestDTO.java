package com.gaselvolcan.msventa.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// Identificación del pedido para su seguimiento.
@Data
public class RastreoRequestDTO {

    @NotBlank(message = "Debes ingresar número")
    @Size(max = 40, message = "El campo número no puede superar 40 caracteres")
    private String numero;

    @NotBlank(message = "Debes ingresar RUT")
    @Size(max = 20, message = "El campo RUT no puede superar 20 caracteres")
    private String rut;
}
