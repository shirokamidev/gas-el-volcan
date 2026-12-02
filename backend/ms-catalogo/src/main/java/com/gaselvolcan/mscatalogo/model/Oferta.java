package com.gaselvolcan.mscatalogo.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla oferta.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "oferta")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Oferta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_oferta")
    private Integer idOferta;

    @Positive(message = "El campo identificador del producto debe ser mayor que cero")
    @NotNull(message = "El campo identificador del producto es obligatorio")
    @Column(name = "id_producto", nullable = false, unique = true)
    private Integer idProducto;

    @NotNull(message = "El campo porcentaje es obligatorio")
    @Min(value = 1, message = "El campo porcentaje debe ser mayor o igual a 1")
    @Max(value = 100, message = "El campo porcentaje debe ser menor o igual a 100")
    @Column(name = "porcentaje_descuento", nullable = false)
    private Integer porcentajeDescuento;

    // Fechas de creación y actualización del registro.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
