package com.gaselvolcan.msusuario.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla usuario_preferencia.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "usuario_preferencia")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class UsuarioPreferencia {

    @Id
    @NotNull(message = "El identificador del usuario es obligatorio")
    @Positive(message = "El identificador del usuario debe ser mayor que cero")
    @Column(name = "id_usuario")
    private Integer idUsuario;

    @NotNull(message = "El campo preferencia de novedades es obligatorio")
    @Column(name = "recibir_novedades", nullable = false)
    private Boolean recibirNovedades;
}
