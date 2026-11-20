package com.gaselvolcan.mscatalogo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Iterator;
import java.util.UUID;

@Service
public class ImagenService {
    @Value("${IMAGENES_DIRECTORIO:${user.home}/.gas-el-volcan/imagenes}")
    private String directorioImagenes;

    // Método para validar y almacena la imagen con un nombre generado por el servidor
    public String guardar(MultipartFile archivo) throws IOException {
        return guardar(archivo, "");
    }

    // Método para almacenar una fotografía asociada a la cuenta autenticada
    public String guardarPerfil(MultipartFile archivo, Integer idUsuario) throws IOException {
        return guardar(archivo, "perfil-" + idUsuario + "-");
    }

    // Método para validar y guardar el archivo según su tipo de uso
    private String guardar(MultipartFile archivo, String prefijo) throws IOException {
        if (archivo.isEmpty() || archivo.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selecciona una imagen de hasta 5 MB");
        }
        try (InputStream archivoEntrada = archivo.getInputStream();
             ImageInputStream entrada = ImageIO.createImageInputStream(archivoEntrada)) {
            if (entrada == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Imagen inválida");
            }
            Iterator<ImageReader> lectores = ImageIO.getImageReaders(entrada);
            if (!lectores.hasNext()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selecciona una imagen JPG o PNG");
            }
            ImageReader lector = lectores.next();
            try {
                String formato = lector.getFormatName().toLowerCase(java.util.Locale.ROOT);
                if (!formato.equals("png") && !formato.equals("jpeg")) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Solo se aceptan imágenes JPG y PNG");
                }
                lector.setInput(entrada);
                if (lector.getWidth(0) > 4000 || lector.getHeight(0) > 4000) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La imagen no puede superar 4000 por 4000 píxeles");
                }
                BufferedImage imagen = lector.read(0);
                if (formato.equals("jpeg")) {
                    formato = "jpg";
                }
                String nombreImagen = prefijo + UUID.randomUUID() + "." + formato;
                Path carpeta = Path.of(directorioImagenes).toAbsolutePath().normalize();
                Files.createDirectories(carpeta);
                if (!ImageIO.write(imagen, formato, carpeta.resolve(nombreImagen).toFile())) {
                    throw new IOException("No se pudo escribir la imagen");
                }
                return "/api/v1/imagenes/" + nombreImagen;
            } finally {
                lector.dispose();
            }
        } catch (javax.imageio.IIOException excepcion) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La imagen está dañada o no es válida");
        }
    }

    // Método para obtener una imagen registrada sin permitir rutas arbitrarias
    public Resource buscar(String nombreImagen) throws IOException {
        if (!nombreImagen.matches("(perfil-[0-9]+-)?[a-f0-9-]{36}\\.(png|jpg)")) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        Path archivo = Path.of(directorioImagenes).toAbsolutePath().normalize().resolve(nombreImagen);
        if (!Files.isRegularFile(archivo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return new UrlResource(archivo.toUri());
    }
}
