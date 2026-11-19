package com.gaselvolcan.mscontacto.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la respuesta administrativa de un mensaje.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "respuesta_contacto")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class RespuestaContacto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_respuesta_contacto")
    private Integer idRespuestaContacto;

    @NotNull(message = "El mensaje de contacto es obligatorio")
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_contacto", nullable = false, unique = true)
    private Contacto contacto;

    @NotNull(message = "El campo administrador id es obligatorio")
    @Positive(message = "El campo administrador id debe ser mayor que cero")
    @Column(name = "id_administrador", nullable = false)
    private Integer idAdministrador;

    @NotBlank(message = "Debes ingresar mensaje respuesta")
    @Size(max = 2000, message = "El campo mensaje respuesta no puede superar 2000 caracteres")
    @Column(name = "mensaje_respuesta", nullable = false, length = 2000)
    private String mensajeRespuesta;

    @NotNull(message = "El campo fecha respuesta es obligatorio")
    @Column(name = "fecha_respuesta", nullable = false)
    private LocalDateTime fechaRespuesta;
}
