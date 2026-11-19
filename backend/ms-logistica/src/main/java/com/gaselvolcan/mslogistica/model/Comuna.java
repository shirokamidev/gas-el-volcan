package com.gaselvolcan.mslogistica.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla comuna.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "comuna")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Comuna {

    @Id
    @Column(name = "id_comuna")
    private Integer idComuna;

    @NotBlank(message = "Debes ingresar el nombre")
    @Size(max = 100, message = "El nombre no puede superar 100 caracteres")
    @Column(name = "nombre_comuna", nullable = false, unique = true, length = 100)
    private String nombreComuna;

    @NotNull(message = "Debes ingresar la latitud")
    @Column(name = "latitud", nullable = false)
    private Double latitud;

    @NotNull(message = "Debes ingresar la longitud")
    @Column(name = "longitud", nullable = false)
    private Double longitud;

    @NotNull(message = "El campo identificador de la zona de despacho es obligatorio")
    @Positive(message = "El campo identificador de la zona de despacho debe ser mayor que cero")
    @Column(name = "id_zona_despacho", nullable = false)
    private Integer idZonaDespacho;
}
