package com.gaselvolcan.mscontenido.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "bloque_blog")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BloqueBlog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_bloque_blog")
    private Integer idBloqueBlog;

    @NotNull(message = "El identificador del blog es obligatorio")
    @Positive(message = "El identificador del blog debe ser mayor que cero")
    @Column(name = "id_blog", nullable = false)
    private Integer idBlog;

    @NotNull(message = "El orden del bloque es obligatorio")
    @Positive(message = "El orden del bloque debe ser mayor que cero")
    @Column(name = "orden_bloque", nullable = false)
    private Integer ordenBloque;

    @NotNull(message = "El tipo del bloque es obligatorio")
    @Positive(message = "El identificador del tipo de bloque debe ser mayor que cero")
    @Column(name = "id_tipo_bloque", nullable = false)
    private Integer idTipoBloque;

    @NotBlank(message = "El texto del bloque es obligatorio")
    @Size(max = 10000, message = "El texto admite hasta 10000 caracteres")
    @Column(name = "texto_bloque", nullable = false, columnDefinition = "TEXT")
    private String textoBloque;
}
