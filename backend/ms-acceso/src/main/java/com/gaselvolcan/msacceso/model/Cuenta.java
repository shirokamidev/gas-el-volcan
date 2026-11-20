package com.gaselvolcan.msacceso.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa las credenciales y los datos de control de una cuenta.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "cuenta")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Cuenta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_cuenta")
    private Integer idCuenta;

    @NotBlank(message = "Debes ingresar correo electrónico")
    @Email(message = "Debes ingresar un correo electrónico válido")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    @Column(name = "correo_cuenta", nullable = false, unique = true, length = 254)
    private String correoCuenta;

    @NotNull(message = "Debes ingresar el rol")
    @Positive(message = "El identificador del rol debe ser mayor que cero")
    @Column(name = "id_rol", nullable = false)
    private Integer idRol;

    @NotBlank(message = "Debes ingresar hash de la contraseña")
    @Size(max = 200, message = "El campo hash de la contraseña no puede superar 200 caracteres")
    @Column(name = "password_hash", nullable = false, length = 200)
    @JsonIgnore // Evita exponer el valor protegido en las respuestas JSON
    private String passwordHash;

    // Fechas de control de la cuenta.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;

    @Column(name = "ultimo_login")
    private LocalDateTime ultimoLogin;

    @NotNull(message = "El campo fecha de cambio de contraseña es obligatorio")
    @Column(name = "fecha_cambio_contrasena", nullable = false)
    private LocalDateTime fechaCambioContrasena;
}
