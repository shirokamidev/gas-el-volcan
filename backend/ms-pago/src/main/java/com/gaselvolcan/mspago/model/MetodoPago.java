package com.gaselvolcan.mspago.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla metodo_pago.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "metodo_pago")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class MetodoPago {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_metodo_pago")
    private Integer idMetodoPago;

    @NotBlank(message = "Debes ingresar nombre del método de pago")
    @Size(max = 50, message = "El campo nombre del método de pago no puede superar 50 caracteres")
    @Column(name = "nombre_metodo_pago", nullable = false, length = 50, unique = true)
    private String nombreMetodoPago;
}
