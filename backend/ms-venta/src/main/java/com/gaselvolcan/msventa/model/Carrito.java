package com.gaselvolcan.msventa.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla carrito.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "carrito")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Carrito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_carrito")
    private Integer idCarrito;

    @NotBlank(message = "El identificador es obligatorio")
    @Size(max = 64, message = "El identificador no puede superar 64 caracteres")
    @Column(name = "identificador_carrito", nullable = false, unique = true, length = 64)
    private String identificadorCarrito;

    // Fechas de creación y actualización del carrito.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
