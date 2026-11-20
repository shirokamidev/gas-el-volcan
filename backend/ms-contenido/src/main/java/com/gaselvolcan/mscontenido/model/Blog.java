package com.gaselvolcan.mscontenido.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

// Representa la tabla blog.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "blog")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Blog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_blog")
    private Integer idBlog;

    @NotNull(message = "El campo categoria id es obligatorio")
    @Positive(message = "El campo categoria id debe ser mayor que cero")
    @Column(name = "id_categoria_blog", nullable = false)
    private Integer idCategoriaBlog;

    @Size(max = 200, message = "El campo titulo no puede superar 200 caracteres")
    @NotBlank(message = "Debes ingresar titulo")
    @Column(name = "titulo_blog", length = 200, nullable = false)
    private String tituloBlog;

    @Size(max = 1000, message = "El campo resumen blog no puede superar 1000 caracteres")
    @NotBlank(message = "Debes ingresar resumen blog")
    @Column(name = "resumen_blog", length = 1000, nullable = false)
    private String resumenBlog;

    @NotNull(message = "El campo fecha de publicación es obligatorio")
    @Column(name = "fecha_publicacion", nullable = false)
    private LocalDate fechaPublicacion;

    @Size(max = 255, message = "El campo imagen blog no puede superar 255 caracteres")
    @Column(name = "imagen_blog", length = 255)
    private String imagenBlog;


}
