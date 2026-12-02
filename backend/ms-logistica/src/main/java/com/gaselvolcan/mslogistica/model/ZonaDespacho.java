package com.gaselvolcan.mslogistica.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla zona.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "zona_despacho")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class ZonaDespacho {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_zona_despacho")
    private Integer idZonaDespacho;

    @NotBlank(message = "Debes ingresar nombre de la zona de despacho")
    @Size(max = 100, message = "El campo nombre de la zona de despacho no puede superar 100 caracteres")
    @Column(name = "nombre_zona_despacho", nullable = false, length = 100)
    private String nombreZonaDespacho;

    @NotBlank(message = "Debes ingresar descripción de la zona de despacho")
    @Size(max = 200, message = "El campo descripción de la zona de despacho no puede superar 200 caracteres")
    @Column(name = "descripcion_zona_despacho", nullable = false, length = 200)
    private String descripcionZonaDespacho;

    @Column(name = "horas_minimas")
    private Integer horasMinimas;

    @Column(name = "horas_maximas")
    private Integer horasMaximas;

    @NotNull(message = "El campo latitud es obligatorio")
    @Column(name = "latitud", nullable = false)
    private Double latitud;

    @NotNull(message = "El campo longitud es obligatorio")
    @Column(name = "longitud", nullable = false)
    private Double longitud;

    @NotNull(message = "El campo zoom es obligatorio")
    @Column(name = "zoom", nullable = false)
    private Integer zoom;

    @NotNull(message = "El identificador es obligatorio")
    @Positive(message = "El identificador debe ser mayor que cero")
    @Column(name = "id_region", nullable = false)
    private Integer idRegion;
}
