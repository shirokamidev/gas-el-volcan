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
@Table(name = "tipo_bloque")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class TipoBloque {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_tipo_bloque")
    private Integer idTipoBloque;

    @NotBlank(message = "El nombre del tipo de bloque es obligatorio")
    @Size(max = 30, message = "El nombre del tipo de bloque admite hasta 30 caracteres")
    @Column(name = "nombre_tipo_bloque", nullable = false, length = 30)
    private String nombreTipoBloque;
}
