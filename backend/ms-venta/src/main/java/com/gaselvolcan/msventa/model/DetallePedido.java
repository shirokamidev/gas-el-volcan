package com.gaselvolcan.msventa.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla detalle pedido.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "detalle_pedido")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class DetallePedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_detalle_pedido")
    private Integer idDetallePedido;

    @NotNull(message = "El campo identificador del pedido es obligatorio")
    @Positive(message = "El campo identificador del pedido debe ser mayor que cero")
    @Column(name = "id_pedido", nullable = false)
    private Integer idPedido;

    @NotNull(message = "El campo identificador del producto es obligatorio")
    @Positive(message = "El campo identificador del producto debe ser mayor que cero")
    @Column(name = "id_producto", nullable = false)
    private Integer idProducto;

    @NotBlank(message = "Debes ingresar código producto")
    @Size(max = 40, message = "El campo código producto no puede superar 40 caracteres")
    @Column(name = "codigo_producto", nullable = false, length = 40)
    private String codigoProducto;

    @NotBlank(message = "Debes ingresar nombre del producto")
    @Size(max = 160, message = "El campo nombre del producto no puede superar 160 caracteres")
    @Column(name = "nombre_producto", nullable = false, length = 160)
    private String nombreProducto;

    @NotNull(message = "El campo cantidad es obligatorio")
    @Positive(message = "El campo cantidad debe ser mayor que cero")
    @Column(name = "cantidad", nullable = false)
    private Integer cantidad;

    @NotNull(message = "El campo precio es obligatorio")
    @PositiveOrZero(message = "El campo precio no puede ser negativo")
    @Column(name = "precio_unitario", nullable = false)
    private Integer precioUnitario;
}
