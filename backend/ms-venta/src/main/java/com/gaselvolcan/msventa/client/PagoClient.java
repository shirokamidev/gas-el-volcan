package com.gaselvolcan.msventa.client;

import com.gaselvolcan.msventa.dto.PagoRequestDTO;
import com.gaselvolcan.msventa.dto.MetodoPagoDTO;
import java.util.List;
import com.gaselvolcan.msventa.dto.PagoResponseDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

// Define las operaciones internas del servicio de pago.
@FeignClient(name = "ms-pago")
public interface PagoClient {

    // Consulta los medios de pago registrados
    @GetMapping("/api/v1/pagos/metodos")
    List<MetodoPagoDTO> listarMetodos();

    // Consulta el registro de pago mediante el microservicio de destino
    @GetMapping("/api/v1/pagos/pedidos/{idPedido}")
    PagoResponseDTO buscar(@PathVariable("idPedido") Integer idPedido);

    // Solicita la creación de el registro de pago mediante el microservicio de destino
    @PostMapping("/api/v1/pagos")
    PagoResponseDTO registrar(@RequestBody PagoRequestDTO datos);

    // Solicita la eliminación de el registro de pago mediante el microservicio de destino
    @DeleteMapping("/api/v1/pagos/pedidos/{idPedido}")
    void eliminar(@PathVariable("idPedido") Integer idPedido, @RequestParam("numero") String numero);
}
