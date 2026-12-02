package com.gaselvolcan.msusuario.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.*;
import lombok.Data;

// Datos intercambiados por la API.
@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PerfilDTO {

    private Integer id;

    @Size(max = 12, message = "El campo RUT no puede superar 12 caracteres")
    @NotBlank(message = "Debes ingresar RUT")
    @Pattern(regexp = "^[0-9]{7,8}[0-9kK]$", message = "El RUT no tiene un formato válido")
    private String rut;

    @Size(max = 80, message = "El campo nombre no puede superar 80 caracteres")
    @NotBlank(message = "Debes ingresar nombre")
    @Pattern(regexp = "^[\\p{L} .'-]+$", message = "El nombre solo puede contener letras y espacios")
    private String nombre;

    @Size(max = 80, message = "El campo apellido paterno no puede superar 80 caracteres")
    @NotBlank(message = "Debes ingresar apellido paterno")
    @Pattern(regexp = "^[\\p{L} .'-]+$", message = "El apellido paterno solo puede contener letras y espacios")
    private String apellidoPaterno;

    @Size(max = 80, message = "El campo apellido materno no puede superar 80 caracteres")
    @Pattern(regexp = "^[\\p{L} .'-]*$", message = "El apellido materno solo puede contener letras y espacios")
    private String apellidoMaterno;

    @Size(max = 20, message = "El campo teléfono no puede superar 20 caracteres")
    @Pattern(regexp = "^([0-9]{9})?$", message = "El teléfono debe tener nueve dígitos")
    private String telefono;

    @Size(max = 250, message = "La referencia de la imagen no puede superar 250 caracteres")
    private String imagenUsuario;

    private Integer idComuna;

    @Size(max = 200, message = "El campo dirección no puede superar 200 caracteres")
    private String direccion;

    @Size(max = 100, message = "El campo referencia no puede superar 100 caracteres")
    private String referencia;

    @NotNull(message = "La preferencia de novedades es obligatoria")
    private Boolean novedades;
}
