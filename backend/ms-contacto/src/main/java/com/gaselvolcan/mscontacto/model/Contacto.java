package com.gaselvolcan.mscontacto.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// Representa la tabla contacto.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "contacto")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Contacto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_contacto")
    private Integer idContacto;

    @NotBlank(message = "Debes ingresar nombre del contacto")
    @Size(max = 120, message = "El campo nombre del contacto no puede superar 120 caracteres")
    @Column(name = "nombre_contacto", nullable = false, length = 120)
    private String nombreContacto;

    @NotBlank(message = "Debes ingresar correo electrónico")
    @Email(message = "Debes ingresar un correo electrónico válido")
    @Size(max = 254, message = "El campo correo electrónico no puede superar 254 caracteres")
    @Column(name = "correo_contacto", nullable = false, length = 254)
    private String correoContacto;

    @NotBlank(message = "Debes ingresar teléfono contacto")
    @Pattern(regexp = "[0-9]{9}", message = "El teléfono debe contener 9 dígitos")
    @Column(name = "telefono_contacto", nullable = false, length = 20)
    private String telefonoContacto;

    @NotBlank(message = "Debes ingresar asunto contacto")
    @Size(max = 150, message = "El campo asunto contacto no puede superar 150 caracteres")
    @Column(name = "asunto_contacto", nullable = false, length = 150)
    private String asuntoContacto;

    @NotBlank(message = "Debes ingresar mensaje contacto")
    @Size(max = 500, message = "El campo mensaje contacto no puede superar 500 caracteres")
    @Column(name = "mensaje_contacto", nullable = false, length = 500)
    private String mensajeContacto;

    // Código privado entregado al remitente para consultar la respuesta.
    @NotBlank(message = "Debes ingresar código")
    @Size(min = 20, max = 20, message = "El código debe tener 20 caracteres")
    @Column(name = "codigo_seguimiento", nullable = false, unique = true, length = 20)
    private String codigoSeguimiento;

    @NotNull(message = "El campo fecha contacto es obligatorio")
    @Column(name = "fecha_contacto", nullable = false)
    private LocalDateTime fechaContacto;
}
