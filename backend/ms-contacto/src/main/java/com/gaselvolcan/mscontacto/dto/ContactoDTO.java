package com.gaselvolcan.mscontacto.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

// Datos de contacto que se intercambian mediante la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContactoDTO {

    @NotBlank(message = "Debes ingresar nombre")
    @Size(max = 120, message = "El campo nombre no puede superar 120 caracteres")
    private String nombre;

    @NotBlank(message = "Debes ingresar correo electrónico")
    @Email(message = "Debes ingresar un correo electrónico válido")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    private String correo;

    @NotBlank(message = "Debes ingresar teléfono")
    @Pattern(regexp = "[0-9]{9}", message = "El teléfono debe contener 9 dígitos")
    private String telefono;

    @NotBlank(message = "Debes ingresar asunto")
    @Pattern(regexp = "consulta|pedido|reclamo|felicitacion", message = "El formato de asunto no es válido")
    private String asunto;

    @NotBlank(message = "Debes ingresar mensaje")
    @Size(max = 500, message = "El campo mensaje no puede superar 500 caracteres")
    private String mensaje;
}
