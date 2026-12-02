package com.gaselvolcan.msventa.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla detalle carrito.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "detalle_carrito")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class DetalleCarrito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_detalle_carrito")
    private Integer idDetalleCarrito;

    @NotNull(message = "El carrito es obligatorio")
    @Positive(message = "El identificador debe ser mayor que cero")
    @Column(name = "id_carrito", nullable = false)
    private Integer idCarrito;

    @NotNull(message = "El campo identificador del producto es obligatorio")
    @Positive(message = "El campo identificador del producto debe ser mayor que cero")
    @Column(name = "id_producto", nullable = false)
    private Integer idProducto;

    @NotNull(message = "El campo cantidad es obligatorio")
    @Positive(message = "El campo cantidad debe ser mayor que cero")
    @Column(name = "cantidad", nullable = false)
    private Integer cantidad;
}
