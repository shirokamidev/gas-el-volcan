package com.gaselvolcan.msacceso.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

// DTO para recibir los datos obligatorios al registrar una cuenta
@Data
public class RegistroRequestDTO {

    @Size(max = 12, message = "El campo RUT no puede superar 12 caracteres")
    @Pattern(regexp = "^([0-9]{7,8}[0-9kK]|[0-9]{7,8}-[0-9kK]|[0-9]{1,2}\\.[0-9]{3}\\.[0-9]{3}-[0-9kK])$", message = "El RUT no tiene un formato válido")
    @NotBlank(message = "Debes ingresar RUT")
    private String rut;

    @Size(max = 80, message = "El campo nombre no puede superar 80 caracteres")
    @Pattern(regexp = "^[\\p{L} .'-]+$", message = "El nombre solo puede contener letras, espacios, puntos o guiones")
    @NotBlank(message = "Debes ingresar nombre")
    private String nombre;

    @Size(max = 80, message = "El campo apellido paterno no puede superar 80 caracteres")
    @Pattern(regexp = "^[\\p{L} .'-]+$", message = "El apellido paterno solo puede contener letras, espacios, puntos o guiones")
    @NotBlank(message = "Debes ingresar apellido paterno")
    private String apellidoPaterno;

    @Size(max = 80, message = "El campo apellido materno no puede superar 80 caracteres")
    @Pattern(regexp = "^[\\p{L} .'-]*$", message = "El apellido materno solo puede contener letras, espacios, puntos o guiones")
    private String apellidoMaterno;

    @Email(message = "Debes ingresar un correo electrónico válido")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    @NotBlank(message = "Debes ingresar correo electrónico")
    private String correo;

    @Size(max = 20, message = "El campo teléfono no puede superar 20 caracteres")
    @Pattern(regexp = "^([0-9]{9})?$", message = "El teléfono debe tener nueve dígitos")
    private String telefono;

    @Size(max = 70, message = "El campo comuna no puede superar 70 caracteres")
    @NotBlank(message = "Debes ingresar la comuna")
    private String comuna;

    @Size(max = 200, message = "El campo dirección no puede superar 200 caracteres")
    @NotBlank(message = "Debes ingresar la dirección")
    private String direccion;

    @Size(max = 100, message = "El campo referencia no puede superar 100 caracteres")
    private String referencia;

    @Size(max = 20, message = "El campo rol no puede superar 20 caracteres")
    @Pattern(regexp = "^(administrador|vendedor|cliente)$", message = "El rol debe ser administrador, vendedor o cliente")
    private String rol;

    @Size(max = 128, message = "El campo contraseña no puede superar 128 caracteres")
    @Pattern(regexp = "^(.{4,10})?$", message = "La contraseña debe tener entre 4 y 10 caracteres")
    @NotBlank(message = "Debes ingresar contraseña")
    private String password;

    private Boolean novedades;
}
