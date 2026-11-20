package com.gaselvolcan.mscatalogo.controller;

import com.gaselvolcan.mscatalogo.service.ImagenService;
import com.gaselvolcan.mscatalogo.service.PermisoService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/v1/imagenes")
public class ImagenController {
    @Autowired
    private ImagenService imagenService;
    @Autowired
    private PermisoService permisoService;

    // Endpoint para cargar una imagen desde el equipo.
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> crear(@RequestParam("archivo") MultipartFile archivo, @RequestHeader(value = "Cookie", required = false) String sesion) throws IOException {
        permisoService.administrador(sesion);
        return new ResponseEntity<>(Map.of("ruta", imagenService.guardar(archivo)), HttpStatus.CREATED);
    }

    // Endpoint para cargar una fotografía de la cuenta autenticada.
    @PostMapping(value = "/perfil", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> crearPerfil(@RequestParam("archivo") MultipartFile archivo, @RequestHeader(value = "Cookie", required = false) String sesion) throws IOException {
        Integer idUsuario = permisoService.usuarioAutenticado(sesion);
        String ruta = imagenService.guardarPerfil(archivo, idUsuario);
        return new ResponseEntity<>(Map.of("ruta", ruta), HttpStatus.CREATED);
    }

    // Endpoint para mostrar una imagen almacenada.
    @GetMapping("/{nombreImagen}")
    public ResponseEntity<Resource> buscar(@PathVariable String nombreImagen) throws IOException {
        Resource imagen = imagenService.buscar(nombreImagen);
        MediaType tipo = MediaType.IMAGE_PNG;
        if (nombreImagen.endsWith(".jpg")) {
            tipo = MediaType.IMAGE_JPEG;
        }
        return ResponseEntity.ok().contentType(tipo).header("X-Content-Type-Options", "nosniff").body(imagen);
    }
}
