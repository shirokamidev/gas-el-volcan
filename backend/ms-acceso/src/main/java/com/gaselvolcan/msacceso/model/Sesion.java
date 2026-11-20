package com.gaselvolcan.msacceso.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla sesion.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "sesion")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Sesion {

    @NotNull(message = "El campo identificador de la cuenta es obligatorio")
    @Positive(message = "El campo identificador de la cuenta debe ser mayor que cero")
    @Id
    @Column(name = "id_cuenta", nullable = false)
    private Integer idCuenta;

    // Identificador aleatorio de la sesión, no se expone en JSON
    @JsonIgnore
    @NotBlank(message = "El identificador de sesión es obligatorio")
    @Column(name = "identificador_sesion", nullable = false, unique = true, length = 36)
    private String identificadorSesion;

    @NotNull(message = "La fecha de expiración es obligatoria")
    @Column(name = "fecha_expiracion", nullable = false)
    private LocalDateTime fechaExpiracion;
}
