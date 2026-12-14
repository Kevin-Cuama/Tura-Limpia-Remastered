# Registro de cambios

Qué se entregó en cada entrega de **Tura Limpia**, qué se corrigió y cómo se verificó. Cada entrega tiene un release en GitHub con su etiqueta. La entrega más reciente va primero.

| Entrega | Cierre | Release | Requisitos |
| --- | --- | --- | --- |
| [Entrega final](#entrega-final) | Lunes 14 de diciembre de 2026 | [`semana-4`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-4) | Seguridad, documentación de la API, mejoras del frontend, pruebas y documentación |
| [Entrega 4](#entrega-4-turnos-programación-servicios-del-día-y-despliegue) | Publicada por adelantado el 30 de noviembre de 2026 | Dentro de [`semana-2`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-2) | RF-14 a RF-20 |
| [Entrega 3](#entrega-3-barrios-rutas-y-recorrido-en-el-mapa) | Lunes 7 de diciembre de 2026 | [`Semana-3`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/Semana-3) | RF-09 a RF-13 |
| [Entrega 2](#entrega-2-vehículos-conductores-y-dashboard) | Lunes 30 de noviembre de 2026 | [`semana-2`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-2) | RF-05 a RF-08, RF-19 |
| [Entrega 1](#entrega-1-acceso-administrativo) | Lunes 23 de noviembre de 2026 | [`semana-1`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-1) | RF-01 a RF-04 |

## Entrega final

Cierre: lunes 14 de diciembre de 2026. Release [`semana-4`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-4), con la etiqueta sobre la versión final de `Produccion`. Evidencias: [entrega final](Evidencias/README.md#entrega-final-seguridad-documentación-de-la-api-pruebas-y-frontend). No agrega módulos nuevos: refuerza la seguridad, mejora la interfaz, documenta la API y el proyecto, y amplía las pruebas. Cada cambio entró con su propio pull request hacia `Desarrollo`.

### Seguridad

- **Cabeceras de seguridad HTTP** con `helmet`: cada respuesta trae `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options` y `X-Frame-Options`, y ya no dice que el backend usa Express. (Rodrigo Pérez)
- **Límite de intentos de inicio de sesión:** después de 5 intentos fallidos en un minuto con el mismo correo desde el mismo equipo, `POST /api/v1/login` responde 429 "Demasiados intentos fallidos. Espere N segundos e intente de nuevo." (Harold Arroyo)
- **Mensaje en español para direcciones de la API que no existen:** antes respondía "Cannot GET …"; ahora "La dirección GET /api/v1/… no existe en la API. Las direcciones válidas están en /api/docs." (Rodrigo Pérez)

### Documentación de la API

- **Swagger en `/api/docs`:** los 43 endpoints agrupados en 10 módulos, con los datos que recibe cada uno, y se pueden probar desde el navegador. (Rodrigo Pérez)
- **Comentarios en el código** de cada función de dashboard, salud, vehículos, conductores, barrios, turnos y autenticación. (Rodrigo Pérez, Johan Grueso, Harold Arroyo)
- **Ejemplos de respuesta en la colección de Postman:** 14 peticiones traen una respuesta real en la pestaña *Examples*. (Joselin Ruiz)

### Frontend

- **Modo oscuro** automático según el sistema y **botón** en la barra superior para elegir claro u oscuro; la elección se recuerda. (Kevin Cuama)
- **Botón de tema también en el inicio de sesión:** se puede elegir claro u oscuro antes de entrar y la elección se mantiene al iniciar sesión; mientras no se elija, sigue al sistema aunque cambie con la página abierta. (Harold Arroyo)
- **Página "No encontrada"** para las direcciones del panel que no existen; antes mandaba al dashboard sin avisar. (Kevin Cuama)
- **Indicador de carga** mientras el servidor responde, con un aviso si tarda (por ejemplo, cuando Render está despertando). (Kevin Cuama)
- **Accesibilidad:** enlace "Saltar al contenido", el foco pasa a la página nueva al navegar y Escape cierra el menú del celular. (Kevin Cuama)
- **Tablas en tarjetas en el celular:** vehículos y conductores, de Jhonier Riascos; programación y servicios del día, de William Riascos.
- **Descargar en CSV** los listados de vehículos y conductores, con los filtros aplicados. (Jhonier Riascos)
- **Aviso de cambios sin guardar** en los formularios de vehículos y conductores. (Jhonier Riascos)
- **Imprimir los servicios del día** en una hoja limpia, sin menú ni botones. (William Riascos, frontend)

### Pruebas

| | Entrega 4 | Entrega final |
| --- | --- | --- |
| Pruebas unitarias del backend (`npm test`) | 65 | **103** |
| Pruebas e2e del backend (`npm run test:e2e`) | 34 | **37** |
| Pruebas del frontend (`npx ng test --watch=false`) | 21 | **23** |
| Colección de Postman (Newman) | 48 peticiones, 53 comprobaciones | **48 peticiones, 53 comprobaciones** |
| Casos de prueba manuales | — | **32** |
| Criterios de aceptación | 28 | **33** |

- Pruebas unitarias nuevas: dashboard (6) y rutas inexistentes (2) de Rodrigo Pérez; barrios (7) y conductores (de 5 a 12) de Johan Grueso; límite de intentos (5), rutas (de 3 a 11) y salud (3) de Harold Arroyo.
- Pruebas e2e nuevas: límite de intentos contra la API completa (3), de Harold Arroyo.
- Casos de prueba manuales, criterios de aceptación V-002 y reporte de pruebas V-002, de Geraldine Valencia.
- Las mejoras del frontend se verificaron en el navegador, en computador y en celular (reporte de pruebas V-002, sección 5); las 21 pruebas del frontend siguen pasando y se agregaron 2 del botón de tema (23 en total).

### Documentación del proyecto

- [Guía de contribución](CONTRIBUTING.md) (en la raíz del repositorio), plantilla de pull request, [matriz de trazabilidad](Docs/Trazabilidad.pdf), [índice de la documentación](Docs/README.md) y [README final](README.md). (Lina Alomia)
- Plantillas de issues, nombre correcto del PDF de configuración (antes `CONFIG~1.PDF`), configuración y variables de entorno V-002 con Neon y este registro de cambios. (Joselin Ruiz)
- Criterios de aceptación V-002, requerimientos no funcionales V-002, casos de prueba manuales, reporte de pruebas V-002 y evidencias de la entrega final (`Evidencias/Entrega final/`). (Geraldine Valencia)
- [Guía de respaldo y restauración de la base de datos](Docs/Respaldo-de-Base-de-Datos.md). (Johan Grueso)
- Comando `npm run db:reiniciar` en `Backend/tura-limpia`: borra la base local, crea las tablas y carga los datos de prueba en un paso; el README del backend advierte que borra todos los datos y que es solo para la base local. (Johan Grueso)
- [Manual de usuario](Docs/Manual%20de%20Usuario/Manual-de-Usuario.pdf), [guía de despliegue con Neon, Render y Vercel](Docs/Despliegue.md) y [entorno de Postman para la versión publicada](Docs/Postman/Tura-Limpia-Produccion.postman_environment.json). (William Riascos)

### Correcciones

- El README decía que `npm run migrate` crea 12 tablas; son 11 (hay 12 migraciones porque una solo agrega una restricción).
- El PDF de configuración del backend tenía un nombre de archivo cortado (`CONFIG~1.PDF`) y el enlace del README apuntaba a ese nombre.
- Los requerimientos no funcionales decían 120 pruebas; la V-002 tiene las cantidades de la versión final.
- El README final había quedado en `Docs/README.md` en lugar del índice; ahora el README va en la raíz, el índice vuelve a `Docs/README.md` y la guía de contribución pasó de `Docs/` a la raíz. (Lina Alomia)
- **Limpieza del repositorio:** se quitaron los archivos sueltos que habían quedado en la raíz (copias de pantallas de vehículos y conductores, capturas y `LEEME.md`), los archivos `Gitkeep` de carpetas que ya tienen contenido, `Evidencias/Evidencias.rar` (repetía las capturas de la semana 1), el `package-lock.json` vacío de la raíz, `Backend/package.json` y `Backend/package-lock.json` (no los usaba nada) y la dependencia sin uso `require` del backend. (Rodrigo Pérez)

## Entrega 4: turnos, programación, servicios del día y despliegue

No tuvo release propio: se adelantó y quedó publicada el 30 de noviembre de 2026 dentro del release [`semana-2`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-2), junto con el despliegue. La etiqueta `semana-4` se usa para la entrega final. Evidencias: [semana 4](Evidencias/README.md#semana-4-turnos-programación-y-servicios-del-día).

- **Turnos (RF-14):** crear, listar y editar; la hora de fin debe ser posterior a la de inicio y el nombre no se repite.
- **Programación del servicio (RF-15, RF-16):** ruta, vehículo, conductor, turno, fecha de inicio y días de la semana; editar, desactivar, reactivar y cancelar; filtros por fecha, ruta, conductor, vehículo y estado.
- **Disponibilidad y conflictos (RF-17, RF-18):** no deja programar vehículos inactivos o en mantenimiento, conductores inactivos o con licencia vencida, ni rutas suspendidas o sin recorrido; advierte cruces de horario del mismo vehículo o conductor.
- **Dashboard y servicios del día (RF-19, RF-20):** indicadores de vehículos, conductores, rutas y programaciones, y la tabla de servicios del día con filtros y acceso al mapa del recorrido.
- **Despliegue:** frontend en Vercel (https://tura-limpia.vercel.app), backend en Render y base de datos PostgreSQL 17 en Neon con SSL.
- **Pruebas:** 65 unitarias y 34 e2e en el backend, 21 en el frontend; Postman: 48 peticiones y 53 comprobaciones.

## Entrega 3: barrios, rutas y recorrido en el mapa

Release [`Semana-3`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/Semana-3), cierre el 7 de diciembre de 2026. Evidencias: [semana 3](Evidencias/README.md#semana-3-barrios-rutas-y-mapa) y el video en `Evidencias/Semana 3/Video/`.

- **Barrios y sectores (RF-09):** registrar, listar con búsqueda y editar; el nombre no se repite aunque cambien las mayúsculas.
- **Rutas (RF-10, RF-11):** crear, listar con filtros, consultar, editar, suspender y reactivar, con nombre, descripción, tipo de servicio y barrios. Al suspender se conservan los datos y el recorrido.
- **Recorrido en el mapa (RF-12, RF-13):** mapa de Buenaventura donde se marcan los puntos del inicio al final; se dibuja la línea, se guarda y se reconstruye al consultar o editar. Exige al menos 2 puntos.
- **Correcciones desde la entrega 2:** las pruebas e2e quedaron en su carpeta y corren una después de otra (antes solo corrían 7 de 34); las pantallas de vehículos y conductores se movieron a `Frontend/`; la conexión con Neon usa `DATABASE_URL` y SSL.
- **Documentación:** requerimientos funcionales V-002, requerimientos no funcionales, reglas de negocio, criterios de aceptación, restricciones y supuestos, diccionario de datos, configuración del backend, documentación del frontend V-002 y reporte de pruebas V-001.

## Entrega 2: vehículos, conductores y dashboard

Release [`semana-2`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-2), cierre el 30 de noviembre de 2026. Evidencias: [semana 2](Evidencias/README.md#semana-2-vehículos-conductores-y-dashboard).

- **Vehículos (RF-05, RF-06):** registrar, listar con búsqueda y filtros, consultar, editar, desactivar y activar; placa única; estado operativo (disponible, en servicio, mantenimiento, fuera de servicio).
- **Conductores (RF-07, RF-08):** registrar, listar, consultar, editar, desactivar y activar; documento y licencia únicos; categoría y vencimiento de la licencia.
- **Dashboard (RF-19):** totales reales de vehículos y conductores calculados en el backend.
- **Correcciones desde la entrega 1:** el dashboard dejó de mostrar datos de ejemplo y usa `GET /api/v1/dashboard/indicadores`; se quitaron las páginas "en construcción"; el trabajo se repartió con un pull request por módulo.
- **Pruebas:** 65 unitarias y 34 e2e en el backend, 21 en el frontend; Postman: 48 peticiones y 53 comprobaciones.

## Entrega 1: acceso administrativo

Release [`semana-1`](https://github.com/Kevin-Cuama/Tura-Limpia-Remastered/releases/tag/semana-1), cierre el 23 de noviembre de 2026. Evidencias: [semana 1](Evidencias/README.md#semana-1-acceso-administrativo).

- **Base de datos:** migraciones que crean las tablas del modelo entidad-relación, administrador inicial y datos mínimos de prueba.
- **Backend:** inicio de sesión con JWT, cierre de sesión que invalida el token, perfil del administrador y rutas protegidas (RF-01 a RF-04).
- **Frontend:** pantalla de login, protección del panel, sesión que se mantiene al recargar, dashboard con accesos a los módulos y cierre de sesión.
- **Pruebas:** 21 unitarias y 7 e2e en el backend, 10 en el frontend.
