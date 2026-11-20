package com.gaselvolcan.mscontenido.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class BlogRequestDTO {
    @NotNull(message = "Selecciona una categoría")
    private Integer idCategoriaBlog;
    @NotBlank(message = "El título es obligatorio")
    @Size(max = 200)
    private String titulo;
    @NotBlank(message = "El resumen es obligatorio")
    @Size(max = 1000)
    private String resumen;
    @NotNull(message = "La fecha es obligatoria")
    private LocalDate fechaPublicacion;
    @Size(max = 255)
    @Pattern(regexp = "(/images/[^\\s]+|/api/v1/imagenes/[a-f0-9-]{36}\\.(png|jpg)|https://[^\\s]+)?", message = "La imagen no es válida")
    private String imagen;
    @NotEmpty(message = "Agrega contenido al blog")
    @Size(max = 50)
    private List<BloqueDTO> bloques;
}
