package com.gaselvolcan.msventa.client;

import com.gaselvolcan.msventa.dto.ProductoCantidadDTO;
import com.gaselvolcan.msventa.dto.ProductoDTO;
import com.gaselvolcan.msventa.dto.ReservaProductoDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Define la comunicación HTTP con catalogo.
@FeignClient(name = "ms-catalogo")
public interface CatalogoClient {

    // Consulta el producto para validar el carrito.
    @GetMapping("/api/v1/productos/{idProducto}")
    ProductoDTO producto(@PathVariable("idProducto") Integer idProducto);

    // Solicita la reserva de stock antes de confirmar la compra.
    @PostMapping("/api/v1/inventarios/reservar")
    List<ReservaProductoDTO> reservar(@RequestBody List<ProductoCantidadDTO> items);

    // Devuelve al inventario las unidades de una compra que no se pudo registrar.
    @PostMapping("/api/v1/inventarios/devolver")
    void devolver(@RequestBody List<ProductoCantidadDTO> items);
}
