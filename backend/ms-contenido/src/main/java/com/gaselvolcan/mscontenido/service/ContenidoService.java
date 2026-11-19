package com.gaselvolcan.mscontenido.service;

import com.gaselvolcan.mscontenido.dto.*;
import com.gaselvolcan.mscontenido.model.*;
import com.gaselvolcan.mscontenido.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.format.DateTimeFormatter;
import java.util.*;

// Consulta las publicaciones de la tienda.
@Slf4j
@Service
public class ContenidoService {

    @Autowired
    private BlogRepository blogRepository;

    @Autowired
    private CategoriaBlogRepository categoriaBlogRepository;

    @Autowired
    private BloqueBlogRepository bloqueBlogRepository;

    @Autowired
    private TipoBloqueRepository tipoBloqueRepository;

    // Método para obtener los datos que utiliza el cliente
    @Transactional(readOnly = true)
    public ContenidoDTO datos() {
        List<BlogDTO> listaBlogs = new ArrayList<>();
        Map<String, List<BloqueDTO>> detalles = new LinkedHashMap<>();

        for (Blog registro : blogRepository.findAllByOrderByIdBlogAsc()) {
            CategoriaBlog categoria = categoriaBlogRepository.findById(registro.getIdCategoriaBlog()).orElseThrow();
            BlogDTO blog = new BlogDTO();
            blog.setId(registro.getIdBlog());
            blog.setTitulo(registro.getTituloBlog());
            blog.setResumen(registro.getResumenBlog());
            blog.setCategoria(String.valueOf(categoria.getIdCategoriaBlog()));
            blog.setNombreCategoria(categoria.getNombreCategoria());
            blog.setFecha(String.valueOf(registro.getFechaPublicacion().getYear()));
            blog.setFechaPublicacion(registro.getFechaPublicacion().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
            blog.setImagen(registro.getImagenBlog());
            blog.setEnlace("/blogs/" + registro.getIdBlog());
            listaBlogs.add(blog);
            detalles.put(String.valueOf(registro.getIdBlog()), consultarBloques(registro.getIdBlog()));
        }

        ContenidoDTO contenido = new ContenidoDTO();
        contenido.setCategoriasBlog(categoriaBlogRepository.findAll());
        contenido.setBlogs(listaBlogs);
        contenido.setDetalles(detalles);

        return contenido;
    }

    // Método para recuperar el contenido en el orden de publicación
    private List<BloqueDTO> consultarBloques(Integer idBlog) {
        List<BloqueDTO> bloques = new ArrayList<>();
        BloqueDTO lista = null;
        for (BloqueBlog registro : bloqueBlogRepository.findByIdBlogOrderByOrdenBloqueAsc(idBlog)) {
            TipoBloque tipoBloque = tipoBloqueRepository.findById(registro.getIdTipoBloque()).orElseThrow();
            String tipo = tipoBloque.getNombreTipoBloque();
            if ("Inicio de lista".equals(tipo)) {
                lista = new BloqueDTO();
                lista.setTipo("lista");
                lista.setItems(new ArrayList<>());
                bloques.add(lista);
            }
            if ("Inicio de lista".equals(tipo) || "Elemento de lista".equals(tipo)) {
                if (lista == null) {
                    throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Lista de blog inválida");
                }
                ElementoDTO elemento = new ElementoDTO();
                elemento.setTexto(registro.getTextoBloque());
                lista.getItems().add(elemento);
            } else {
                lista = null;
                BloqueDTO bloque = new BloqueDTO();
                if ("Subtítulo".equals(tipo)) {
                    bloque.setTipo("h2");
                } else {
                    bloque.setTipo("p");
                }
                bloque.setTexto(registro.getTextoBloque());
                bloques.add(bloque);
            }
        }
        return bloques;
    }

    // Método para guardar la publicación y sus bloques en una misma transacción
    @Transactional
    public Integer guardarBlog(Integer idBlog, BlogRequestDTO datos) {
        Blog blog = new Blog();
        if (idBlog != null) {
            blog = blogRepository.findById(idBlog).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        }
        if (!categoriaBlogRepository.existsById(datos.getIdCategoriaBlog())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Categoría inválida");
        }
        blog.setIdCategoriaBlog(datos.getIdCategoriaBlog());
        blog.setTituloBlog(datos.getTitulo().trim());
        blog.setResumenBlog(datos.getResumen().trim());
        blog.setFechaPublicacion(datos.getFechaPublicacion());
        String imagen = datos.getImagen();
        if (imagen == null || imagen.isBlank()) {
            imagen = "/images/productos/sin-imagen.svg";
        }
        blog.setImagenBlog(imagen);
        blogRepository.save(blog);
        eliminarBloques(blog.getIdBlog());
        int orden = 1;
        for (BloqueDTO bloque : datos.getBloques()) {
            if (bloque == null || bloque.getTipo() == null || !List.of("p", "h2", "lista").contains(bloque.getTipo())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tipo de bloque inválido");
            }
            if ("lista".equals(bloque.getTipo())) {
                if (bloque.getItems() == null || bloque.getItems().isEmpty() || bloque.getItems().size() > 50) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Lista inválida");
                }
                String tipo = "Inicio de lista";
                for (ElementoDTO elemento : bloque.getItems()) {
                    if (elemento == null) {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Elemento inválido");
                    }
                    validarTexto(elemento.getTexto());
                    guardarBloque(blog.getIdBlog(), orden, tipo, elemento.getTexto());
                    orden++;
                    tipo = "Elemento de lista";
                }
            } else {
                validarTexto(bloque.getTexto());
                String tipo = "Párrafo";
                if ("h2".equals(bloque.getTipo())) {
                    tipo = "Subtítulo";
                }
                guardarBloque(blog.getIdBlog(), orden, tipo, bloque.getTexto());
                orden++;
            }
        }
        return blog.getIdBlog();
    }

    // Método para validar el texto de un bloque
    private void validarTexto(String texto) {
        if (texto == null || texto.isBlank() || texto.length() > 10000) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El texto del bloque es obligatorio y admite hasta 10000 caracteres");
        }
    }

    // Método para guardar un bloque de contenido
    private void guardarBloque(Integer idBlog, int orden, String tipo, String texto) {
        BloqueBlog bloque = new BloqueBlog();
        bloque.setIdBlog(idBlog);
        bloque.setOrdenBloque(orden);
        TipoBloque tipoBloque = tipoBloqueRepository.findByNombreTipoBloque(tipo).orElseThrow();
        bloque.setIdTipoBloque(tipoBloque.getIdTipoBloque());
        bloque.setTextoBloque(texto.replaceAll("[\\p{Z}\\s]+", " ").strip());
        bloqueBlogRepository.save(bloque);
    }

    // Método para eliminar los bloques de una publicación
    private void eliminarBloques(Integer idBlog) {
        bloqueBlogRepository.deleteAll(bloqueBlogRepository.findByIdBlogOrderByOrdenBloqueAsc(idBlog));
        bloqueBlogRepository.flush();
    }

    // Método para eliminar una publicación y sus bloques
    @Transactional
    public void eliminarBlog(Integer idBlog) {
        Blog blog = blogRepository.findById(idBlog).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        eliminarBloques(idBlog);
        blogRepository.delete(blog);
    }
}
