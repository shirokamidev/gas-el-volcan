package com.gaselvolcan.mslogistica.service;

import com.gaselvolcan.mslogistica.dto.ComunaDTO;
import com.gaselvolcan.mslogistica.dto.ComunaRegionDTO;
import com.gaselvolcan.mslogistica.dto.LogisticaDTO;
import com.gaselvolcan.mslogistica.dto.RegionDTO;
import com.gaselvolcan.mslogistica.dto.SucursalDTO;
import com.gaselvolcan.mslogistica.dto.ZonaDespachoDTO;
import com.gaselvolcan.mslogistica.model.Comuna;
import com.gaselvolcan.mslogistica.model.Region;
import com.gaselvolcan.mslogistica.model.Sucursal;
import com.gaselvolcan.mslogistica.model.ZonaDespacho;
import com.gaselvolcan.mslogistica.repository.ComunaRepository;
import com.gaselvolcan.mslogistica.repository.RegionRepository;
import com.gaselvolcan.mslogistica.repository.SucursalRepository;
import com.gaselvolcan.mslogistica.repository.ZonaDespachoRepository;
import com.gaselvolcan.mslogistica.model.HorarioZonaDespacho;
import com.gaselvolcan.mslogistica.repository.HorarioZonaDespachoRepository;
import java.time.format.DateTimeFormatter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

// Servicio para gestionar las operaciones de logistica
@Slf4j
@Service
public class LogisticaService {

    @Autowired
    private RegionRepository regionRepository;

    @Autowired
    private ComunaRepository comunaRepository;

    @Autowired
    private ZonaDespachoRepository zonaDespachoRepository;

    @Autowired
    private SucursalRepository sucursalRepository;

    @Autowired
    private HorarioZonaDespachoRepository horarioZonaDespachoRepository;

    // Método para organizar las comunas por región y relacionar cada comuna con su zona de despacho
    public LogisticaDTO datos() {
        List<Region> regiones = regionRepository.findAll();
        Map<String, List<ComunaDTO>> diccionario = new LinkedHashMap<>();
        Map<String, Integer> zonaPorComuna = new LinkedHashMap<>();
        Map<String, String> regionPorComuna = new LinkedHashMap<>();

        for (Region region : regiones) {
            diccionario.put(region.getNombreRegion(), new ArrayList<>());
        }

        // La región se obtiene desde la zona para evitar datos duplicados.
        Map<Integer, String> regionPorZona = new LinkedHashMap<>();
        Map<Integer, String> nombrePorComuna = new LinkedHashMap<>();
        List<ZonaDespacho> zonasRegistradas = zonaDespachoRepository.findAll();

        for (ZonaDespacho zona : zonasRegistradas) {
            Region region = regionRepository.findById(zona.getIdRegion()).orElseThrow();
            regionPorZona.put(zona.getIdZonaDespacho(), region.getNombreRegion());
        }

        for (Comuna comuna : comunaRepository.findAll()) {
            ComunaDTO comunaDTO = new ComunaDTO();
            comunaDTO.setValor(comuna.getNombreComuna());
            comunaDTO.setTexto(comuna.getNombreComuna());
            comunaDTO.setPosicion(List.of(comuna.getLatitud(), comuna.getLongitud()));
            nombrePorComuna.put(comuna.getIdComuna(), comuna.getNombreComuna());
            diccionario.get(regionPorZona.get(comuna.getIdZonaDespacho())).add(comunaDTO);
            zonaPorComuna.put(comuna.getNombreComuna(), comuna.getIdZonaDespacho());
            regionPorComuna.put(comuna.getNombreComuna(), regionPorZona.get(comuna.getIdZonaDespacho()));
        }

        // Prepara los datos de las zonas que se muestran en el mapa.
        List<ZonaDespachoDTO> zonas = new ArrayList<>();

        for (ZonaDespacho zona : zonasRegistradas) {
            ZonaDespachoDTO zonaDTO = new ZonaDespachoDTO();
            zonaDTO.setId(zona.getIdZonaDespacho());
            zonaDTO.setNombre(zona.getNombreZonaDespacho());
            zonaDTO.setDescripcion(zona.getDescripcionZonaDespacho());
            zonaDTO.setHorario(formatearHorario(zona.getIdZonaDespacho()));
            zonaDTO.setTiempoEstimado(formatearTiempo(zona));
            zonaDTO.setPosicionReferencia(List.of(zona.getLatitud(), zona.getLongitud()));
            zonaDTO.setZoom(zona.getZoom());
            zonaDTO.setRegion(regionPorZona.get(zona.getIdZonaDespacho()));
            zonas.add(zonaDTO);
        }

        // Relaciona cada sucursal con su comuna, región y ubicación geográfica.
        List<SucursalDTO> sucursales = new ArrayList<>();

        for (Sucursal sucursal : sucursalRepository.findAll()) {
            SucursalDTO sucursalDTO = new SucursalDTO();
            sucursalDTO.setId(sucursal.getIdSucursal());
            sucursalDTO.setNombre(sucursal.getNombreSucursal());
            sucursalDTO.setComuna(nombrePorComuna.get(sucursal.getIdComuna()));
            sucursalDTO.setRegion(regionPorComuna.get(nombrePorComuna.get(sucursal.getIdComuna())));
            sucursalDTO.setZonaId(sucursal.getIdZonaDespacho());
            sucursalDTO.setReferencia(sucursal.getReferenciaSucursal());
            sucursalDTO.setPosicion(List.of(sucursal.getLatitud(), sucursal.getLongitud()));
            sucursales.add(sucursalDTO);
        }

        LogisticaDTO logistica = new LogisticaDTO();
        List<RegionDTO> regionesDTO = new ArrayList<>();

        for (Region region : regiones) {
            RegionDTO regionDTO = new RegionDTO();
            regionDTO.setValor(region.getNombreRegion());
            regionDTO.setTexto(region.getNombreRegion());
            regionesDTO.add(regionDTO);
        }
        logistica.setRegionesVolcan(regionesDTO);
        logistica.setDiccionarioComunas(diccionario);
        logistica.setZonasVolcan(zonas);
        logistica.setZonaPorComuna(zonaPorComuna);
        logistica.setPuntosVolcan(sucursales);
        // Usa la primera sucursal registrada como centro inicial del mapa
        if (!sucursales.isEmpty()) {
            logistica.setCentroMapaVolcan(sucursales.get(0).getPosicion());
        } else {
            logistica.setCentroMapaVolcan(new ArrayList<>());
        }


        return logistica;
    }
    // Método para agrupar los días que comparten las mismas horas de atención
    private String formatearHorario(Integer idZonaDespacho) {
        List<String> nombresDias = List.of("Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo");
        Map<String, List<Integer>> horarios = new LinkedHashMap<>();
        DateTimeFormatter formatoHora = DateTimeFormatter.ofPattern("HH:mm");
        for (HorarioZonaDespacho horario : horarioZonaDespachoRepository.findByIdZonaDespachoOrderByDiaSemanaAscHoraInicioAsc(idZonaDespacho)) {
            String horas = horario.getHoraInicio().format(formatoHora) + " a " + horario.getHoraTermino().format(formatoHora) + " hrs.";
            if (!horarios.containsKey(horas)) {
                horarios.put(horas, new ArrayList<>());
            }
            horarios.get(horas).add(horario.getDiaSemana());
        }
        List<String> grupos = new ArrayList<>();
        for (Map.Entry<String, List<Integer>> horario : horarios.entrySet()) {
            List<Integer> dias = horario.getValue();
            int primero = dias.get(0);
            int ultimo = dias.get(dias.size() - 1);
            String textoDias;
            if (dias.size() > 2 && ultimo - primero + 1 == dias.size()) {
                textoDias = nombresDias.get(primero - 1) + " a " + nombresDias.get(ultimo - 1);
            } else {
                List<String> etiquetas = new ArrayList<>();
                for (Integer dia : dias) {
                    etiquetas.add(nombresDias.get(dia - 1));
                }
                textoDias = String.join(" y ", etiquetas);
            }
            grupos.add(textoDias + " | " + horario.getKey());
        }
        return String.join("; ", grupos);
    }

    // Método para formatear las horas estimadas de despacho
    private String formatearTiempo(ZonaDespacho zona) {
        if (zona.getHorasMinimas() == null) {
            return "Según agenda";
        }
        return zona.getHorasMinimas() + " a " + zona.getHorasMaximas() + " horas";
    }

    // Método para buscar una comuna por su identificador
    public ComunaRegionDTO buscarPorId(Integer idComuna) {
        Comuna comuna = comunaRepository.findById(idComuna).orElse(null);

        return armarComunaRegionDTO(comuna);
    }

    // Método para buscar una comuna por su nombre
    public ComunaRegionDTO buscarPorNombre(String nombreComuna) {
        Comuna comuna = comunaRepository.findByNombreComunaIgnoreCase(nombreComuna).orElse(null);

        return armarComunaRegionDTO(comuna);
    }

    // Método para obtener la región asociada a la comuna
    private ComunaRegionDTO armarComunaRegionDTO(Comuna comuna) {
        if (comuna == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Comuna no encontrada");
        }

        ZonaDespacho zona = zonaDespachoRepository.findById(comuna.getIdZonaDespacho()).orElseThrow();
        Region region = regionRepository.findById(zona.getIdRegion()).orElseThrow();
        ComunaRegionDTO respuesta = new ComunaRegionDTO();
        respuesta.setIdComuna(comuna.getIdComuna());
        respuesta.setNombreComuna(comuna.getNombreComuna());
        respuesta.setRegion(region.getNombreRegion());

        return respuesta;
    }
}
