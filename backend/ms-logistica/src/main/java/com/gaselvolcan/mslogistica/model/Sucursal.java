package com.gaselvolcan.mslogistica.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla sucursal.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "sucursal")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Sucursal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_sucursal")
    private Integer idSucursal;

    @NotBlank(message = "Debes ingresar nombre de la sucursal")
    @Size(max = 100, message = "El campo nombre de la sucursal no puede superar 100 caracteres")
    @Column(name = "nombre_sucursal", nullable = false, length = 100)
    private String nombreSucursal;

    @NotNull(message = "El identificador es obligatorio")
    @Positive(message = "El identificador debe ser mayor que cero")
    @Column(name = "id_comuna", nullable = false)
    private Integer idComuna;

    @NotNull(message = "El campo identificador de la zona de despacho es obligatorio")
    @Positive(message = "El campo identificador de la zona de despacho debe ser mayor que cero")
    @Column(name = "id_zona_despacho", nullable = false)
    private Integer idZonaDespacho;

    @NotBlank(message = "Debes ingresar referencia de la sucursal")
    @Size(max = 200, message = "El campo referencia de la sucursal no puede superar 200 caracteres")
    @Column(name = "referencia_sucursal", nullable = false, length = 200)
    private String referenciaSucursal;

    @NotNull(message = "El campo latitud es obligatorio")
    @Column(name = "latitud", nullable = false)
    private Double latitud;

    @NotNull(message = "El campo longitud es obligatorio")
    @Column(name = "longitud", nullable = false)
    private Double longitud;
}
