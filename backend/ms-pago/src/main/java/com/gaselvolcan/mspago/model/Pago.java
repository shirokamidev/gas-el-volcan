package com.gaselvolcan.mspago.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

// Representa la tabla pago.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "pago")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Pago {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_pago")
    private Integer idPago;

    @NotNull(message = "El campo identificador del pedido es obligatorio")
    @Positive(message = "El campo identificador del pedido debe ser mayor que cero")
    @Column(name = "id_pedido", nullable = false, unique = true)
    private Integer idPedido;

    @NotNull(message = "El campo identificador del método de pago es obligatorio")
    @Positive(message = "El campo identificador del método de pago debe ser mayor que cero")
    @Column(name = "id_metodo_pago", nullable = false)
    private Integer idMetodoPago;

    @NotNull(message = "El campo monto pago es obligatorio")
    @PositiveOrZero(message = "El campo monto pago no puede ser negativo")
    @Column(name = "monto_pago", nullable = false, precision = 12, scale = 0)
    @Digits(integer = 12, fraction = 0, message = "El monto debe tener hasta doce dígitos enteros")
    private BigDecimal montoPago;

    @NotBlank(message = "Debes ingresar estado pago")
    @Size(max = 20, message = "El campo estado pago no puede superar 20 caracteres")
    @Column(name = "estado_pago", nullable = false, length = 20)
    @Pattern(regexp = "^(PENDIENTE|REGISTRADO|ANULADO)$", message = "El estado del pago no es válido")
    private String estadoPago;

    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
