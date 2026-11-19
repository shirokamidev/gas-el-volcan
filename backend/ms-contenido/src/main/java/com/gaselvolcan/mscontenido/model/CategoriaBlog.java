package com.gaselvolcan.mscontenido.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla categoria_blog.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "categoria_blog")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class CategoriaBlog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_categoria_blog")
    private Integer idCategoriaBlog;

    @Size(max = 100, message = "El campo nombre no puede superar 100 caracteres")
    @NotBlank(message = "Debes ingresar nombre")
    @Column(name = "nombre_categoria", length = 100, nullable = false)
    private String nombreCategoria;
}
