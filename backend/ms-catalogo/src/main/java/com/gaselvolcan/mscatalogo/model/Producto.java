package com.gaselvolcan.mscatalogo.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla producto.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "producto")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_producto")
    private Integer idProducto;

    @NotBlank(message = "Debes ingresar código producto")
    @Size(max = 40, message = "El campo código producto no puede superar 40 caracteres")
    @Column(name = "codigo_producto", nullable = false, unique = true, length = 40)
    private String codigoProducto;

    @NotBlank(message = "Debes ingresar nombre del producto")
    @Size(max = 160, message = "El campo nombre del producto no puede superar 160 caracteres")
    @Column(name = "nombre_producto", nullable = false, length = 160)
    private String nombreProducto;

    @NotNull(message = "Debes ingresar categoría")
    @Positive(message = "La categoría debe ser mayor que cero")
    @Column(name = "id_categoria", nullable = false)
    private Integer idCategoria;

    @Size(max = 500, message = "El campo descripción producto no puede superar 500 caracteres")
    @Column(name = "descripcion_producto", nullable = false, length = 1000)
    private String descripcionProducto;

    @NotNull(message = "El campo precio residencial es obligatorio")
    @Positive(message = "El campo precio residencial debe ser mayor que cero")
    @Column(name = "precio_residencial", nullable = false)
    private Integer precioResidencial;

    @NotNull(message = "El campo precio comercial es obligatorio")
    @Positive(message = "El campo precio comercial debe ser mayor que cero")
    @Column(name = "precio_comercial", nullable = false)
    private Integer precioComercial;

    @NotNull(message = "El campo stock es obligatorio")
    @PositiveOrZero(message = "El campo stock no puede ser negativo")
    @Column(name = "stock", nullable = false)
    private Integer stock;

    @NotNull(message = "El campo stock crítico es obligatorio")
    @PositiveOrZero(message = "El campo stock crítico no puede ser negativo")
    @Column(name = "stock_critico", nullable = false)
    private Integer stockCritico;

    @NotBlank(message = "Debes ingresar imagen producto")
    @Size(max = 255, message = "El campo imagen producto no puede superar 255 caracteres")
    @Pattern(regexp = "(/images/[^\\s]+|/api/v1/imagenes/[a-f0-9-]{36}\\.(png|jpg)|https://[^\\s]+)", message = "El formato de imagen no es válido")
    @Column(name = "imagen_producto", nullable = false, length = 255)
    private String imagenProducto;

    // Fechas de creación y actualización del registro.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
