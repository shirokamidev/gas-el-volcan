package com.gaselvolcan.mscatalogo.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla categoria.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "categoria")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_categoria")
    private Integer idCategoria;

    @NotBlank(message = "Debes ingresar nombre de la categoría")
    @Size(max = 70, message = "El campo nombre de la categoría no puede superar 70 caracteres")
    @Column(name = "nombre_categoria", nullable = false, length = 70)
    private String nombreCategoria;

    // Fechas de creación y actualización del registro.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
