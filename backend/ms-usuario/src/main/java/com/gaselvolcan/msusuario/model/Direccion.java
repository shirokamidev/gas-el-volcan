package com.gaselvolcan.msusuario.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla direccion.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "direccion")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Direccion {

    @Id
    @NotNull(message = "El identificador del usuario es obligatorio")
    @Positive(message = "El identificador del usuario debe ser mayor que cero")
    @Column(name = "id_usuario")
    private Integer idUsuario;

    @Positive(message = "El identificador de la comuna debe ser mayor que cero")
    @Column(name = "id_comuna")
    private Integer idComuna;

    @Size(max = 200, message = "El campo dirección usuario no puede superar 200 caracteres")
    @Column(name = "direccion_usuario", length = 200)
    private String direccionUsuario;

    @Size(max = 100, message = "El campo referencia direccion no puede superar 100 caracteres")
    @Column(name = "referencia_direccion", length = 100)
    private String referenciaDireccion;
}
