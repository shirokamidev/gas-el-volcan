package com.gaselvolcan.msacceso.service;

import com.gaselvolcan.msacceso.client.LogisticaClient;
import com.gaselvolcan.msacceso.client.UsuarioClient;
import com.gaselvolcan.msacceso.dto.*;
import com.gaselvolcan.msacceso.model.*;
import com.gaselvolcan.msacceso.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.*;

// Servicio para gestionar las operaciones de acceso
@Slf4j
@Service
public class AccesoService {

    @Autowired
    private CuentaRepository cuentaRepository;

    @Autowired
    private RolRepository rolRepository;

    @Autowired
    private SesionRepository sesionRepository;

    @Autowired
    private ClavesService clavesService;

    @Autowired
    private UsuarioClient usuarioClient;

    @Autowired
    private LogisticaClient logisticaClient;

    // Método para consultar la cuenta por su correo electrónico
    public Cuenta buscarCorreo(String correo) {
        return cuentaRepository.findByCorreoCuentaIgnoreCase(correo).orElse(null);
    }

    // Método para validar el login de un usuario
    public Cuenta autenticar(String correo, String clave) {
        log.info("Operación autenticar en Acceso");

        Cuenta usuario = buscarCorreo(correo);

        if (usuario == null || !clavesService.verificar(clave, usuario.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos");
        }

        return usuario;
    }

    // Método para iniciar la sesión y registrar el último acceso de la cuenta
    @Transactional
    public String iniciar(Cuenta cuenta) {
        sesionRepository.deleteByFechaExpiracionLessThan(LocalDateTime.now());
        sesionRepository.flush();

        Sesion sesion = new Sesion();
        sesion.setIdCuenta(cuenta.getIdCuenta());
        sesion.setIdentificadorSesion(UUID.randomUUID().toString());
        sesion.setFechaExpiracion(LocalDateTime.now().plusMinutes(30));
        sesionRepository.save(sesion);

        cuenta.setUltimoLogin(LocalDateTime.now());
        cuentaRepository.save(cuenta);

        return sesion.getIdentificadorSesion();
    }

    // Método para comprobar que el identificador corresponde a una sesión vigente
    private Sesion buscarSesion(String identificador) {
        if (identificador == null || identificador.length() != 36) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Inicia sesión");
        }

        Optional<Sesion> sesionEncontrada = sesionRepository.findByIdentificadorSesion(identificador);

        if (sesionEncontrada.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sesión no válida");
        }

        Sesion sesion = sesionEncontrada.get();

        if (!sesion.getFechaExpiracion().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sesión vencida");
        }

        return sesion;
    }

    // Método para obtener la cuenta correspondiente a una sesión válida
    public Cuenta validar(String identificador) {
        Sesion sesion = buscarSesion(identificador);
        return buscar(sesion.getIdCuenta());
    }

    // Método para renovar el vencimiento de una sesión activa
    @Transactional
    public void renovarSesion(String identificador) {
        Sesion sesion = buscarSesion(identificador);
        sesion.setFechaExpiracion(LocalDateTime.now().plusMinutes(30));
        sesionRepository.save(sesion);
    }

    // Método para cerrar la sesión correspondiente al identificador recibido
    @Transactional
    public void cerrar(String identificador) {
        if (identificador != null && identificador.length() == 36) {
            Optional<Sesion> sesionEncontrada = sesionRepository.findByIdentificadorSesion(identificador);

            if (sesionEncontrada.isPresent()) {
                sesionRepository.delete(sesionEncontrada.get());
            }
        }
    }

    // Método para comprobar los permisos del administrador
    public void administrador(String autorizacion) {
        Cuenta cuenta = validar(autorizacion);

        if (!"administrador".equals(nombreRol(cuenta))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }
    }

    // Método para construir el DTO de respuesta con los datos del usuario
    public UsuarioResponseDTO datos(Cuenta cuenta) {
        PerfilDTO perfil = usuarioClient.buscar(cuenta.getIdCuenta());
        UsuarioResponseDTO datos = new UsuarioResponseDTO();
        datos.setId(cuenta.getIdCuenta());
        datos.setRut(perfil.getRut());
        datos.setNombre(perfil.getNombre());
        datos.setApellidoPaterno(perfil.getApellidoPaterno());
        datos.setApellidoMaterno(perfil.getApellidoMaterno());
        datos.setCorreo(cuenta.getCorreoCuenta());
        datos.setTelefono(perfil.getTelefono());
        datos.setImagenUsuario(perfil.getImagenUsuario());
        datos.setDireccion(perfil.getDireccion());
        datos.setReferencia(perfil.getReferencia());
        datos.setRol(nombreRol(cuenta));
        datos.setNovedades(perfil.getNovedades());
        datos.setFechaCreacion(cuenta.getFechaCreacion());
        datos.setFechaActualizacion(cuenta.getFechaActualizacion());
        datos.setUltimoLogin(cuenta.getUltimoLogin());
        datos.setFechaCambioContrasena(cuenta.getFechaCambioContrasena());
        String region = "";

        if (perfil.getIdComuna() != null) {
            ComunaRegionDTO comuna = logisticaClient.buscarPorId(perfil.getIdComuna());
            datos.setComuna(comuna.getNombreComuna());
            region = comuna.getRegion();
        } else {
            datos.setComuna("");
        }
        datos.setRegion(region);

        return datos;
    }

    // Método para obtener todos los registros de acceso de la base de datos
    public List<UsuarioResponseDTO> listar() {
        log.info("Operación listar en Acceso");

        List<UsuarioResponseDTO> datos = new ArrayList<>();

        for (Cuenta cuenta : cuentaRepository.findAll()) {
            datos.add(datos(cuenta));
        }

        return datos;
    }

    // Método para buscar un registro de acceso por su ID
    public Cuenta buscar(Integer idCuenta) {
        log.info("Operación buscar en Acceso");

        return cuentaRepository.findById(idCuenta).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    // Método para validar la longitud y obligatoriedad del dato recibido
    private String texto(String valor, String campo, int longitudMaxima, boolean obligatorio) {
        if (valor == null && !obligatorio) {
            return "";
        }

        if (valor == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Campo inválido: " + campo);
        }
        String resultado = valor.trim();

        if (resultado.length() > longitudMaxima
                || (obligatorio
                && resultado.isEmpty())
                || resultado.matches("(?s).*\\p{Cntrl}.*")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Campo inválido: " + campo);
        }

        return resultado;
    }

    // Método para registrar un cliente desde el formulario de la tienda
    @Transactional
    public Cuenta registrarCliente(RegistroRequestDTO datos) {
        log.info("Operación registrarCliente en Acceso");

        return guardar(armarUsuarioRequestDTO(datos), null, false, true);
    }

    // Método para crear una cuenta desde el panel administrativo
    @Transactional
    public Cuenta crearUsuario(RegistroRequestDTO datos) {
        log.info("Operación crearUsuario en Acceso");

        if (datos.getTelefono() == null || datos.getTelefono().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El teléfono es obligatorio");
        }

        if (datos.getRol() == null || datos.getRol().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El rol es obligatorio");
        }

        return guardar(armarUsuarioRequestDTO(datos), null, true, true);
    }

    // Método para construir la petición de usuario con los datos del registro
    private UsuarioRequestDTO armarUsuarioRequestDTO(RegistroRequestDTO peticionRegistro) {
        UsuarioRequestDTO peticionUsuario = new UsuarioRequestDTO();
        peticionUsuario.setRut(peticionRegistro.getRut());
        peticionUsuario.setNombre(peticionRegistro.getNombre());
        peticionUsuario.setApellidoPaterno(peticionRegistro.getApellidoPaterno());
        peticionUsuario.setApellidoMaterno(peticionRegistro.getApellidoMaterno());
        peticionUsuario.setCorreo(peticionRegistro.getCorreo());
        peticionUsuario.setTelefono(peticionRegistro.getTelefono());
        peticionUsuario.setComuna(peticionRegistro.getComuna());
        peticionUsuario.setDireccion(peticionRegistro.getDireccion());
        peticionUsuario.setReferencia(peticionRegistro.getReferencia());
        peticionUsuario.setRol(peticionRegistro.getRol());
        peticionUsuario.setPassword(peticionRegistro.getPassword());
        peticionUsuario.setNovedades(peticionRegistro.getNovedades());

        return peticionUsuario;
    }

    // Método para actualizar el perfil de la cuenta autenticada sin permitir cambios de rol o contraseña
    @Transactional
    public UsuarioResponseDTO actualizarPerfil(String autorizacion, UsuarioRequestDTO datosPerfil) {
        log.info("Operación actualizarPerfil en Acceso");

        Cuenta cuentaAutenticada = validar(autorizacion);
        datosPerfil.setRol(null);
        datosPerfil.setPassword(null);
        Cuenta cuentaActualizada = guardar(datosPerfil, cuentaAutenticada,
                "administrador".equals(nombreRol(cuentaAutenticada)), false);

        return datos(cuentaActualizada);
    }

    // Método para actualizar una cuenta desde el panel administrativo
    @Transactional
    public UsuarioResponseDTO actualizarUsuario(Integer idCuenta, UsuarioRequestDTO datosUsuario) {
        log.info("Operación actualizarUsuario en Acceso");

        Cuenta cuentaEncontrada = buscar(idCuenta);
        datosUsuario.setImagenUsuario(null);

        if ("administrador".equals(nombreRol(cuentaEncontrada))) {
            datosUsuario.setRol(null);
        }
        Cuenta cuentaActualizada = guardar(datosUsuario, cuentaEncontrada, true, false);

        return datos(cuentaActualizada);
    }

    // Método para guardar los datos de acceso en la base de datos
    @Transactional
    public Cuenta guardar(UsuarioRequestDTO datos, Cuenta cuenta, boolean esAdministrador, boolean nuevo) {
        log.info("Operación guardar en Acceso");

        PerfilDTO perfil;

        if (nuevo) {
            cuenta = new Cuenta();
            perfil = new PerfilDTO();
            cuenta.setFechaCreacion(LocalDateTime.now());
            cuenta.setIdRol(buscarRol("cliente"));
            perfil.setNovedades(false);
        } else {
            perfil = usuarioClient.buscar(cuenta.getIdCuenta());
        }

        if (nuevo || esAdministrador) {
            String correo = cuenta.getCorreoCuenta();
            if (nuevo || datos.getCorreo() != null) {
                correo = texto(datos.getCorreo(), "correo", 254, true).toLowerCase(Locale.ROOT);
            }
            String rut = perfil.getRut();
            if (nuevo || datos.getRut() != null) {
                rut = texto(datos.getRut(), "rut", 12, true).replaceAll("[.\\-]", "").toUpperCase(Locale.ROOT);
            }
            if (!correo.matches("[^@\\s]+@[^@\\s]+\\.[^@\\s]+")
                    || !rut.matches("[0-9]{7,8}[0-9K]")
                    || !correo.matches("(?i)[^@]+@(gmail\\.com|duoc\\.cl|profesor\\.duoc\\.cl)")) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "RUT o correo inválido");
            }
            if ((nuevo || !rut.equals(perfil.getRut())) && !rutValido(rut)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "RUT inválido");
            }
            cuenta.setCorreoCuenta(correo);
            perfil.setRut(rut);
        }

        if (nuevo || datos.getNombre() != null) {
            perfil.setNombre(texto(datos.getNombre(), "nombre", 80, true));
        }

        if (nuevo || datos.getApellidoPaterno() != null) {
            perfil.setApellidoPaterno(texto(datos.getApellidoPaterno(), "apellidoPaterno", 80, true));
        }

        if (nuevo || datos.getApellidoMaterno() != null) {
            perfil.setApellidoMaterno(texto(datos.getApellidoMaterno(), "apellidoMaterno", 80, false));
        }
        String apellidoMaterno = perfil.getApellidoMaterno();

        if (apellidoMaterno == null) {
            apellidoMaterno = "";
        }

        for (String nombre : List.of(perfil.getNombre(), perfil.getApellidoPaterno(), apellidoMaterno)) {
            if (!nombre.matches("[\\p{L} .'-]*")) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nombre o apellido inválido");
            }
        }

        if (nuevo || datos.getTelefono() != null) {
            String telefono = texto(datos.getTelefono(), "telefono", 20, false);
            if (!telefono.isBlank() && !telefono.matches("[0-9]{9}")) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Teléfono inválido");
            }
            perfil.setTelefono(telefono);
        }

        if (nuevo || datos.getComuna() != null) {
            String comuna = texto(datos.getComuna(), "comuna", 70, false);
            if (!comuna.isBlank()) {
                ComunaRegionDTO comunaRegistrada = logisticaClient.buscarPorNombre(comuna);
                perfil.setIdComuna(comunaRegistrada.getIdComuna());
            } else {
                perfil.setIdComuna(null);
            }
        }

        if (nuevo || datos.getDireccion() != null) {
            perfil.setDireccion(texto(datos.getDireccion(), "direccion", 200, false));
        }

        if (nuevo || datos.getReferencia() != null) {
            perfil.setReferencia(texto(datos.getReferencia(), "referencia", 100, false));
        }

        if (esAdministrador && datos.getRol() != null) {
            String rol = texto(datos.getRol(), "rol", 20, true);
            if (!List.of("administrador", "vendedor", "cliente").contains(rol)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rol inválido");
            }
            cuenta.setIdRol(buscarRol(rol));
        }

        if (!nuevo && datos.getImagenUsuario() != null) {
            String imagenUsuario = datos.getImagenUsuario();
            String formatoImagen = "/api/v1/imagenes/perfil-" + cuenta.getIdCuenta() + "-[a-f0-9-]{36}\\.(png|jpg)";

            if (imagenUsuario.isEmpty()) {
                perfil.setImagenUsuario(null);
            } else if (imagenUsuario.matches(formatoImagen) || imagenUsuario.equals(perfil.getImagenUsuario())) {
                perfil.setImagenUsuario(imagenUsuario);
            } else {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Imagen de perfil inválida");
            }
        }

        if (datos.getNovedades() != null) {
            perfil.setNovedades(datos.getNovedades());
        }

        if (nuevo) {
            String clave = texto(datos.getPassword(), "password", 128, true);
            cambiarClave(cuenta, clave);
        }

        if (!nuevo && esAdministrador && datos.getPassword() != null && !datos.getPassword().isBlank()) {
            cambiarClave(cuenta, datos.getPassword());
            sesionRepository.deleteByIdCuenta(cuenta.getIdCuenta());
        }
        cuenta.setFechaActualizacion(LocalDateTime.now());
        cuentaRepository.saveAndFlush(cuenta);
        perfil.setId(cuenta.getIdCuenta());
        usuarioClient.guardar(cuenta.getIdCuenta(), perfil);

        return cuenta;
    }

    // Método para comprobar el dígito verificador del RUT
    private boolean rutValido(String rut) {
        int suma = 0;
        int factor = 2;

        for (int posicion = rut.length() - 2; posicion >= 0; posicion--) {
            int numero = Integer.parseInt(rut.substring(posicion, posicion + 1));
            suma = suma + numero * factor;
            factor = factor + 1;

            if (factor > 7) {
                factor = 2;
            }
        }

        int resultado = 11 - suma % 11;
        String digitoVerificador;

        if (resultado == 11) {
            digitoVerificador = "0";
        } else if (resultado == 10) {
            digitoVerificador = "K";
        } else {
            digitoVerificador = String.valueOf(resultado);
        }

        return rut.substring(rut.length() - 1).equals(digitoVerificador);
    }

    // Método para validar y proteger la nueva contraseña
    public void cambiarClave(Cuenta cuenta, String clave) {
        if (clave == null || clave.length() < 4 || clave.length() > 10) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Contraseña inválida");
        }
        cuenta.setPasswordHash(clavesService.proteger(clave));
        cuenta.setFechaCambioContrasena(LocalDateTime.now());
        cuenta.setFechaActualizacion(LocalDateTime.now());
    }

    // Método para actualizar la contraseña e invalidar las sesiones anteriores
    @Transactional
    public void actualizarClave(Cuenta cuenta, String actual, String nueva) {
        log.info("Operación actualizarClave en Acceso");

        if (!clavesService.verificar(actual, cuenta.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Contraseña actual incorrecta");
        }
        cambiarClave(cuenta, nueva);
        cuentaRepository.save(cuenta);
        sesionRepository.deleteByIdCuenta(cuenta.getIdCuenta());
    }

    // Método para eliminar el registro de acceso de la base de datos
    @Transactional
    public void eliminar(Cuenta cuenta) {
        log.info("Operación eliminar en Acceso");

        if ("administrador".equals(nombreRol(cuenta))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }
        usuarioClient.eliminar(cuenta.getIdCuenta());
        // Eliminamos la sesión asociada antes de eliminar la cuenta
        sesionRepository.deleteByIdCuenta(cuenta.getIdCuenta());
        sesionRepository.flush();

        cuentaRepository.delete(cuenta);
    }
    // Método para consultar el nombre del rol asignado a la cuenta
    private String nombreRol(Cuenta cuenta) {
        return rolRepository.findById(cuenta.getIdRol()).orElseThrow().getNombreRol();
    }

    // Método para obtener el identificador del rol seleccionado
    private Integer buscarRol(String nombre) {
        return rolRepository.findByNombreRol(nombre)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rol inválido"))
                .getIdRol();
    }
}
