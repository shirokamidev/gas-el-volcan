package com.gaselvolcan.msventa.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

// Datos de despacho y productos que solicita el cliente. Los importes se calculan en el servidor.
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class PedidoRequestDTO {

    @NotBlank(message = "Debes ingresar cliente")
    @Size(max = 160, message = "El campo cliente no puede superar 160 caracteres")
    private String cliente;

    @NotBlank(message = "Debes ingresar teléfono")
    @Size(max = 20, message = "El campo teléfono no puede superar 20 caracteres")
    private String telefono;

    @NotBlank(message = "Debes ingresar dirección")
    @Size(max = 200, message = "El campo dirección no puede superar 200 caracteres")
    private String direccion;

    @NotBlank(message = "Debes ingresar comuna")
    @Size(max = 70, message = "El campo comuna no puede superar 70 caracteres")
    private String comuna;

    @NotBlank(message = "Debes ingresar región")
    @Size(max = 70, message = "El campo región no puede superar 70 caracteres")
    private String region;

    @Size(max = 100, message = "El campo referencia no puede superar 100 caracteres")
    private String referencia;

    @NotBlank(message = "Debes ingresar medio de pago")
    @Size(max = 50, message = "El campo medio de pago no puede superar 50 caracteres")
    private String medioPago;

    @Size(max = 30, message = "El campo cupon no puede superar 30 caracteres")
    private String cupon;

    @NotEmpty(message = "Debes ingresar al menos un registro en productos")
    @Size(max = 100, message = "El campo productos no puede superar 100 elementos")
    @Valid
    private List<ProductoCantidadDTO> productos;
}
