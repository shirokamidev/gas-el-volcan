package com.gaselvolcan.msventa.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla pedido.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "pedido")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_pedido")
    private Integer idPedido;

    @NotBlank(message = "Debes ingresar número pedido")
    @Size(max = 25, message = "El campo número pedido no puede superar 25 caracteres")
    @Column(name = "numero_pedido", nullable = false, unique = true, length = 25)
    private String numeroPedido;

    @NotNull(message = "El campo fecha pedido es obligatorio")
    @Column(name = "fecha_pedido", nullable = false)
    private LocalDateTime fechaPedido;

    @NotBlank(message = "Debes ingresar RUT")
    @Size(max = 12, message = "El campo RUT no puede superar 12 caracteres")
    @Column(name = "rut_cliente", nullable = false, length = 12)
    @Pattern(regexp = "^[0-9]{7,8}[0-9kK]$", message = "El RUT no tiene un formato válido")
    private String rutCliente;

    @NotNull(message = "El campo identificador del usuario es obligatorio")
    @Positive(message = "El campo identificador del usuario debe ser mayor que cero")
    @Column(name = "id_usuario", nullable = false)
    private Integer idUsuario;

    @NotBlank(message = "Debes ingresar nombre del cliente")
    @Size(max = 160, message = "El campo nombre del cliente no puede superar 160 caracteres")
    @Column(name = "nombre_cliente", nullable = false, length = 160)
    private String nombreCliente;

    @NotBlank(message = "Debes ingresar correo electrónico")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    @Email(message = "Debes ingresar un correo electrónico válido")
    @Column(name = "correo_cliente", nullable = false, length = 254)
    private String correoCliente;

    @Size(max = 20, message = "El campo teléfono cliente no puede superar 20 caracteres")
    @Column(name = "telefono_cliente", nullable = false, length = 20)
    private String telefonoCliente;

    @Size(max = 200, message = "El campo dirección entrega no puede superar 200 caracteres")
    @Column(name = "direccion_entrega", nullable = false, length = 200)
    private String direccionEntrega;

    @NotNull(message = "Debes ingresar la comuna")
    @Positive(message = "El identificador de la comuna debe ser mayor que cero")
    @Column(name = "id_comuna", nullable = false)
    private Integer idComuna;

    @Size(max = 100, message = "El campo referencia entrega no puede superar 100 caracteres")
    @Column(name = "referencia_entrega", length = 100)
    private String referenciaEntrega;

    @NotNull(message = "El campo descuento es obligatorio")
    @PositiveOrZero(message = "El campo descuento no puede ser negativo")
    @Column(name = "porcentaje_descuento", nullable = false)
    @Max(value = 15, message = "El descuento no puede superar el 15 por ciento")
    private Integer porcentajeDescuento;

    @NotNull(message = "El campo costo despacho es obligatorio")
    @PositiveOrZero(message = "El campo costo despacho no puede ser negativo")
    @Column(name = "costo_despacho", nullable = false)
    private Integer costoDespacho;

    @Size(max = 15, message = "El campo vehiculo no puede superar 15 caracteres")
    @Column(name = "patente_vehiculo", length = 15)
    private String patenteVehiculo;

    @NotNull(message = "El campo etapa es obligatorio")
    @Positive(message = "El identificador del estado debe ser mayor que cero")
    @Column(name = "id_estado_pedido", nullable = false)
    private Integer idEstadoPedido;

    @Column(name = "inicio_recorrido")
    private Long inicioRecorrido;

    @Column(name = "fecha_entrega")
    private LocalDateTime fechaEntrega;

    // Fechas de creación y actualización del registro.
    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @NotNull(message = "El campo fecha de actualización es obligatorio")
    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;
}
