package com.gaselvolcan.mslogistica.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa la tabla region.
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "region")
@JsonInclude(JsonInclude.Include.NON_NULL) // Oculta los campos nulos en las respuestas JSON
public class Region {

    @Id
    @Column(name = "id_region")
    private Integer idRegion;

    @NotBlank(message = "Debes ingresar el nombre")
    @Size(max = 100, message = "El nombre no puede superar 100 caracteres")
    @Column(name = "nombre_region", nullable = false, unique = true, length = 100)
    private String nombreRegion;

}
