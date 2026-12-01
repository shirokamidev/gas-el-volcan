# Adaptación del despliegue a Gas El Volcán 3.0.0

La [guía de despliegue original](guia-despliegue-aws.pdf) describe el entorno AWS implementado anteriormente, con las carpetas `api` y `app`. Se conserva el PDF como registro original. Para reproducir el procedimiento con esta estructura, aplicar las equivalencias siguientes.

| Ruta de la guía original | Ruta de esta versión |
| :--- | :--- |
| `C:\opt\gas-el-volcan\api` | `C:\opt\gas-el-volcan\backend` |
| `C:\opt\gas-el-volcan\app` | `C:\opt\gas-el-volcan\frontend` |
| `/opt/gas-el-volcan/api` | `/opt/gas-el-volcan/backend` |
| `/opt/gas-el-volcan/app` | `/opt/gas-el-volcan/frontend` |
| `api/deploy/volcan@.service` | `backend/deploy/volcan@.service` |
| `api/deploy/nginx.conf` | `backend/deploy/nginx.conf` |
| `api/ms-gateway/pruebas-catalogo.http` | `backend/ms-gateway/pruebas-catalogo.http` |

La ruta HTTP `/api/v1` y el prefijo del proxy `/api/` no cambian. Tampoco cambian los nombres de los diez módulos, los puertos, los esquemas MySQL, ni `/etc/gas-el-volcan/volcan.env`. La unidad systemd y el archivo Nginx incluidos en esta versión ya utilizan las rutas nuevas. No copiar la unidad nueva sobre un servidor antiguo que siga utilizando `/opt/gas-el-volcan/api` sin trasladar primero sus artefactos; la guía original sigue siendo válida para ese servidor.

## Publicación

La guía original describe VPC, subred pública, IGW, tabla de rutas, Security Group, EC2, EBS, MySQL y Nginx. El backend se compila con Maven en Windows y se transfieren los diez JAR. React se compila con `VITE_API_URL=/api/v1` (archivo `frontend/.env.production`). Nginx sirve `frontend/dist` y reenvía `/api/` a `127.0.0.1:8080`. En una publicación HTTP de demostración se adapta `listen 127.0.0.1:80` a `listen 80` según la guía. No publicar 3306, 8761 ni 8081–8088. No copiar las credenciales de MySQL de desarrollo a una publicación pública. HTTPS debe configurarse antes de uso productivo.

## Recuperación e IP elástica

La guía original documenta la recuperación con IP dinámica. En una intervención posterior se asoció una dirección IP elástica a `ec2-volcan-G3`. Mientras se mantenga reservada y asociada, la dirección pública permanece estable al detener e iniciar EC2. El arranque pudo completarse después de esperar; no se confirmó que la IP elástica causara una detención.

Desde AWS Academy iniciar la sesión y comprobar que EC2 se encuentre en ejecución. Si se usa una IP nueva, actualizar la dirección de SSH y `FRONTEND_ORIGIN` una sola vez. El frontend compilado utiliza la ruta relativa `/api/v1` y no necesita recompilarse por un cambio de IP.

En Ubuntu, sustituir `IP_PUBLICA` por la dirección vigente antes de ejecutar:

```bash
sudo sed -i 's|^FRONTEND_ORIGIN=.*|FRONTEND_ORIGIN=http://IP_PUBLICA|' /etc/gas-el-volcan/volcan.env
sudo grep '^FRONTEND_ORIGIN=' /etc/gas-el-volcan/volcan.env
sudo systemctl restart volcan@ms-registry.service
curl -fsS http://127.0.0.1:8761/actuator/health
```

Una vez Registry esté UP, reiniciar los servicios afectados y Gateway. Si se desea reiniciar los ocho módulos de negocio en lugar de solo los que utilizan el origen, utilizar:

```bash
sudo systemctl restart volcan@ms-acceso.service volcan@ms-catalogo.service volcan@ms-logistica.service volcan@ms-contenido.service volcan@ms-venta.service volcan@ms-contacto.service volcan@ms-usuario.service volcan@ms-pago.service
sudo systemctl restart volcan@ms-gateway.service
```

Esperar el arranque y consultar Actuator en 8761, 8080 y 8081–8088. Comprobar `curl -i http://127.0.0.1:8080/api/v1/productos` y `curl -i http://127.0.0.1/api/v1/productos`. El túnel SSH para pruebas REST mantiene su puerto local. Si la clave PEM se copió a otro equipo Windows, autorizar la IP de ese equipo en SSH y restringir el archivo a su usuario antes de conectar. No publicar la clave PEM. No ejecutar el SQL destructivo durante una recuperación.

La IP elástica corresponde al despliegue de demostración; no se usa en la configuración local de esta versión y no implica disponibilidad permanente del laboratorio.
