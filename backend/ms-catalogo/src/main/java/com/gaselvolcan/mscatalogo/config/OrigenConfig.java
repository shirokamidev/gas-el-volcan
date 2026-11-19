package com.gaselvolcan.mscatalogo.config;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;

// Valida el origen de las solicitudes que modifican datos.
@Component
public class OrigenConfig implements Filter {

    @Value("${FRONTEND_ORIGIN:http://localhost:5173}")
    private String origenPermitido;

    @Override
    public void doFilter(ServletRequest solicitudServlet, ServletResponse respuestaServlet, FilterChain cadenaFiltros) throws IOException, ServletException {
        HttpServletRequest solicitud = (HttpServletRequest) solicitudServlet;
        HttpServletResponse respuesta = (HttpServletResponse) respuestaServlet;
        String origenRecibido = solicitud.getHeader("Origin");
        String metodo = solicitud.getMethod();

        if (!"GET".equals(metodo)
                && !"HEAD".equals(metodo)
                && !"OPTIONS".equals(metodo)
                && origenRecibido != null
                && !origenPermitido.equals(origenRecibido)) {
            respuesta.sendError(403);
            return;
        }
        cadenaFiltros.doFilter(solicitudServlet, respuestaServlet);
    }
}
