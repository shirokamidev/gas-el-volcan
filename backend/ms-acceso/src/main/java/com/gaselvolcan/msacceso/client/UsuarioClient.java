package com.gaselvolcan.msacceso.client;

import com.gaselvolcan.msacceso.dto.PerfilDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

// Define la comunicación con los datos personales del usuario.
@FeignClient(name = "ms-usuario")
public interface UsuarioClient {

    // Consulta los datos del usuario mediante el microservicio de destino
    @GetMapping("/api/v1/usuarios/{idUsuario}")
    PerfilDTO buscar(@PathVariable("idUsuario") Integer idUsuario);

    // Solicita la actualización de los datos del usuario mediante el microservicio de destino
    @PutMapping("/api/v1/usuarios/{idUsuario}")
    PerfilDTO guardar(@PathVariable("idUsuario") Integer idUsuario, @RequestBody PerfilDTO perfil);

    // Solicita la eliminación de los datos del usuario mediante el microservicio de destino
    @DeleteMapping("/api/v1/usuarios/{idUsuario}")
    void eliminar(@PathVariable("idUsuario") Integer idUsuario);
}
