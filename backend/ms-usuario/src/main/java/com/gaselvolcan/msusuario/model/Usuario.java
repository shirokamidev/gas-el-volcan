package com.gaselvolcan.msusuario.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla usuario.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "usuario")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Usuario {

    @Id
    @NotNull(message = "El identificador del usuario es obligatorio")
    @Positive(message = "El identificador del usuario debe ser mayor que cero")
    @Column(name = "id_usuario")
    private Integer idUsuario;

    @Size(max = 12, message = "El campo RUT no puede superar 12 caracteres")
    @NotBlank(message = "Debes ingresar RUT")
    @Column(name = "rut", length = 12, nullable = false)
    @Pattern(regexp = "^[0-9]{7,8}[0-9kK]$", message = "El RUT no tiene un formato válido")
    private String rut;

    @Size(max = 80, message = "El campo nombre del usuario no puede superar 80 caracteres")
    @NotBlank(message = "Debes ingresar nombre del usuario")
    @Column(name = "nombre_usuario", length = 80, nullable = false)
    private String nombreUsuario;

    @Size(max = 80, message = "El campo apellido paterno no puede superar 80 caracteres")
    @NotBlank(message = "Debes ingresar apellido paterno")
    @Column(name = "apellido_paterno", length = 80, nullable = false)
    private String apellidoPaterno;

    @Size(max = 80, message = "El campo apellido materno no puede superar 80 caracteres")
    @Column(name = "apellido_materno", length = 80)
    private String apellidoMaterno;

    @Size(max = 20, message = "El campo teléfono usuario no puede superar 20 caracteres")
    @Column(name = "telefono_usuario", length = 20)
    private String telefonoUsuario;

    @Size(max = 250, message = "La referencia de la imagen no puede superar 250 caracteres")
    @Column(name = "imagen_usuario", length = 250)
    private String imagenUsuario;

    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
