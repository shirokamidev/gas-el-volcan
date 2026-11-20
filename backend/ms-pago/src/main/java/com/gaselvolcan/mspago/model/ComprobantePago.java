package com.gaselvolcan.mspago.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla comprobante_pago.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "comprobante_pago")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class ComprobantePago {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_comprobante_pago")
    private Integer idComprobantePago;

    @NotNull(message = "El campo pago id es obligatorio")
    @Positive(message = "El campo pago id debe ser mayor que cero")
    @Column(name = "id_pago", nullable = false, unique = true)
    private Integer idPago;

    @NotBlank(message = "Debes ingresar número comprobante pago")
    @Size(max = 40, message = "El campo número comprobante pago no puede superar 40 caracteres")
    @Column(name = "numero_comprobante_pago", nullable = false, unique = true, length = 40)
    private String numeroComprobantePago;

    @NotNull(message = "El campo fecha de creación es obligatorio")
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;
}
